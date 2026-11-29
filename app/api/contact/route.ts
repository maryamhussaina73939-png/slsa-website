import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export const runtime = "nodejs";

// Best-effort in-memory rate limit (per server instance). For multi-instance
// production use, back this with Supabase/Upstash/Vercel KV.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ message: "Too many messages. Please try again later." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input." }, { status: 400 });
  const d = parsed.data;

  // Spam protection: honeypot filled or form submitted implausibly fast → pretend success.
  if (d.website || (d.startedAt && Date.now() - d.startedAt < 2500)) return NextResponse.json({ ok: true });

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "SLSA Website <onboarding@resend.dev>";
  const sbUrl = process.env.SUPABASE_URL;
  const sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const emailConfigured = !!(resendKey && to);
  const dbConfigured = !!(sbUrl && sbKey);
  if (!emailConfigured && !dbConfigured) {
    return NextResponse.json({ code: "not_configured", message: "Message delivery is not configured." }, { status: 503 });
  }

  let delivered = false;

  if (dbConfigured) {
    const r = await fetch(`${sbUrl}/rest/v1/contact_messages`, {
      method: "POST",
      headers: { apikey: sbKey!, Authorization: `Bearer ${sbKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject, message: d.message }),
    }).catch(() => null);
    if (r?.ok) delivered = true;
  }

  if (emailConfigured) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to!.split(",").map((s) => s.trim()),
        reply_to: d.email,
        subject: `[SLSA website] ${d.subject} — ${d.name}`,
        html: `<p><strong>From:</strong> ${esc(d.name)} &lt;${esc(d.email)}&gt;</p><p><strong>Subject:</strong> ${esc(d.subject)}</p><p>${esc(d.message).replace(/\n/g, "<br>")}</p>`,
      }),
    }).catch(() => null);
    if (r?.ok) delivered = true;
  }

  if (!delivered) return NextResponse.json({ message: "We couldn't deliver your message. Please email slsa@aiu.edu.my directly." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

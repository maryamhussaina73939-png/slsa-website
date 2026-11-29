"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, contactSubjects, type ContactInput } from "@/lib/validations";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string } | { kind: "unconfigured" };

export function ContactForm({ defaultSubject }: { defaultSubject?: (typeof contactSubjects)[number] }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: defaultSubject, message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (data, event) => {
    const formEl = event?.target as HTMLFormElement | undefined;
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: Number(formEl?.dataset.t) || undefined }),
      });
      const json = (await res.json().catch(() => ({}))) as { code?: string; message?: string };
      if (res.ok) {
        setStatus({ kind: "success" });
        reset({ name: "", email: "", subject: undefined, message: "", website: "" });
        if (formEl) delete formEl.dataset.t; // time-trap restarts on next load; honeypot still applies
      } else if (json.code === "not_configured") setStatus({ kind: "unconfigured" });
      else setStatus({ kind: "error", message: json.message ?? "Something went wrong. Please try again or email us directly." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  });

  const err = (id: string, msg?: string) => msg && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-semibold text-[#a4161a]">{msg}</p>;

  return (
    <form ref={(el) => { if (el && !el.dataset.t) el.dataset.t = String(Date.now()); }} onSubmit={onSubmit} noValidate className="card space-y-6 p-7 sm:p-10" aria-describedby="form-status">
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-bold text-burgundy">Full Name <span aria-hidden className="text-maroon">*</span></label>
          <input id="name" autoComplete="name" className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} {...register("name")} />
          {err("name", errors.name?.message)}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-bold text-burgundy">Email Address <span aria-hidden className="text-maroon">*</span></label>
          <input id="email" type="email" inputMode="email" autoComplete="email" className="field" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} {...register("email")} />
          {err("email", errors.email?.message)}
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-bold text-burgundy">Subject <span aria-hidden className="text-maroon">*</span></label>
        <select id="subject" className="field" defaultValue={defaultSubject ?? ""} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-err" : undefined} {...register("subject")}>
          <option value="" disabled>Choose a subject…</option>
          {contactSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {err("subject", errors.subject?.message)}
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-bold text-burgundy">Message <span aria-hidden className="text-maroon">*</span></label>
        <textarea id="message" rows={6} className="field resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} {...register("message")} />
        {err("message", errors.message?.message)}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-maroon w-full sm:w-auto">
        {isSubmitting ? <><Loader2 className="size-4 animate-spin" /> Sending…</> : <><Send className="size-4" /> Send Message</>}
      </button>

      <div id="form-status" role="status" aria-live="polite">
        {status.kind === "success" && (
          <p className="flex gap-3 rounded-2xl bg-lanka-green/10 p-4 text-sm font-semibold text-[#00573f]"><CheckCircle2 className="size-5 shrink-0" />Thank you — your message has been sent. The SLSA committee will reply by email.</p>
        )}
        {status.kind === "error" && (
          <p className="flex gap-3 rounded-2xl bg-[#a4161a]/10 p-4 text-sm font-semibold text-[#a4161a]"><AlertCircle className="size-5 shrink-0" />{status.message}</p>
        )}
        {status.kind === "unconfigured" && (
          <p className="flex gap-3 rounded-2xl bg-lanka-orange/15 p-4 text-sm font-semibold text-wine"><AlertCircle className="size-5 shrink-0" />Setup required: message delivery has not been configured on this site yet, so your message was NOT sent. Please email slsa@aiu.edu.my directly.</p>
        )}
      </div>
    </form>
  );
}

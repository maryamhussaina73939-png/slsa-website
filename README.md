# SLSA — Sri Lankan Students Association · AIU

Official website of the Sri Lankan Students Association at Al Bukhary International University.
Stack: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · React Hook Form + Zod · Lucide.

## Run
```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint && npm run build && npm start
```

## Deploy (Vercel)
1. Push to GitHub → "Import Project" on vercel.com (framework auto-detected).
2. Add the environment variables below under Project → Settings → Environment Variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the final domain (canonical URLs, sitemap, social cards).

## Environment variables
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Email delivery of contact-form messages (Resend) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Optional: store messages in Supabase (run `docs/supabase-schema.sql`) |

Configure at least one delivery option. Until then the form tells visitors, honestly, that delivery is not set up and that their message was **not** sent. Keys are only read in `app/api/contact/route.ts` (server-side).

## Updating content (no code design changes needed)
| What | File |
|---|---|
| Contact details, social links, hero video, WhatsApp, developer links | `lib/site.ts` |
| Events (+ auto-generated `/events/[slug]` pages), photos, purpose/activities/outcomes | `data/events.ts` |
| News articles | `data/news.ts` |
| Committees by academic session (5 executive + 18 subcommittee), advisor | `data/committees.ts` |
| Testimonials (verified only) | `data/testimonials.ts` |
| Scholarship partners (verified only) | `data/partners.ts` |
| Homepage statistics (set `value` to reveal a hidden stat) | `data/stats.ts` |
| FAQs | `data/faqs.ts` |

Put images in `public/images`, `public/gallery/<event-slug>/` and reference them as `{ src: "/gallery/...", alt: "..." }`.
**Hero video:** drop an authentic SLSA video in `public/videos/` and set `heroVideo` in `lib/site.ts` (mp4/webm + poster). It never loads on mobile, with reduced motion, or with data-saver.

## Placeholder (stock) content — replace later
All photos, people, testimonials, partners and a few numbers are **temporary placeholders** so the site looks complete. Swap them when ready:
- **Images:** every file in `public/stock/` is a placeholder. Overwrite a file with the same name, or set your own `src` in the data files. Events get 1 cover + 6 gallery photos automatically (`lib/stock.ts`); override with `coverImage` / `gallery` on an event in `data/events.ts`.
- **Committee (5 executive + 18 subcommittee per session) and advisor:** `data/committees.ts` (names, positions, photos, bios).
- **Testimonials:** `data/testimonials.ts` · **Partners (logo, name, description):** `data/partners.ts`
- **Temporary numbers:** students, projects, years of history, students engaged — `data/stats.ts`
- **Generic event text** (purpose / activities / outcomes per category): `generic` in `data/events.ts`
- **News stories:** `data/news.ts`
Remember to replace all of the above with real, verified content before public launch.

## Brand
Colours are defined once in `app/globals.css` (`@theme`). The logo is the original artwork, never redrawn; on dark backgrounds it sits on an ivory disc for legibility.

## Information still required from SLSA
- Verified totals: Sri Lankan students, projects (counting method), years of history (founding records) — hidden until provided
- Names, positions, portraits and short bios for every executive (5/yr) and subcommittee (18/yr) member, for each session — and confirmation that sessions 2025/2026 and 2026/2027 are the right ones to list
- Association Advisor profile and photograph
- Event photographs and (optionally) purpose/activities/outcomes; missing dates/venues; **year of the Henna Stall**
- Real news articles with photographs (current news is seeded only from the supplied event records)
- Verified testimonials with permission; scholarship partners with logo permission
- Verified social media URLs and official WhatsApp number
- Authentic hero video + photographs (home, About, scholarship "student experience")
- Developer photo, GitHub, LinkedIn, portfolio URLs (`lib/site.ts`)
- **Verify before launch:** the phone number supplied (+60 4-730 0000) differs from the AIU number listed on several third-party directories (+60 4-774 7300); confirm against aiu.edu.my. Also confirm the map pin and the AIU scholarship eligibility figures (age 17–20, CGPA 2.80) against the live AIU pages.

## Not included in this phase
Authenticated admin dashboard / CMS (brief marks it optional). Content is centralised in typed files so a Supabase-backed admin can replace them later without touching the UI.

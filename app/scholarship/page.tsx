import type { Metadata } from "next";
import { AlertTriangle, ArrowUpRight, Check, FileText, GraduationCap, Info, Users, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { officialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Scholarship Support",
  description: "Peer guidance for aspiring Sri Lankan students applying to Al Bukhary International University — application steps, documents and official AIU links. SLSA does not award scholarships.",
  alternates: { canonical: "/scholarship" },
};

const steps = [
  { t: "Explore Programmes", d: "Explore AIU programmes and identify the programme that matches your academic background and goals." },
  { t: "Check Eligibility", d: "Review the latest age, academic, financial, and other eligibility requirements." },
  { t: "Prepare Documents", d: "Prepare the relevant academic, identity, financial, and supporting documents." },
  { t: "Submit Application", d: "Complete the application through the official AIU admissions portal." },
  { t: "Assessment and Interview", d: "AIU reviews eligible applications and coordinates the scholarship interview process." },
];

const docs = [
  "Passport copy",
  "Academic transcripts",
  "School completion certificates",
  "Highest qualification results",
  "English proficiency documents, if available or required",
  "Parents' identity documents",
  "Parents' income documents",
  "Utility bills",
  "Verification letter where required",
  "Other documents requested by AIU",
];

const help = [
  "Sharing general information about AIU",
  "Explaining the student experience",
  "Providing guidance from current Sri Lankan students",
  "Helping applicants understand the application journey",
  "Connecting new students with appropriate contacts",
  "Sharing arrival and transition advice",
];

const resources = [
  { t: "AIU Scholarship Information", u: officialLinks.scholarship },
  { t: "AIU Application Portal", u: officialLinks.apply },
  { t: "AIU Admissions FAQ", u: officialLinks.faq },
  { t: "AIU Required Documents", u: officialLinks.documents },
  { t: "AIU Academic Programmes", u: officialLinks.programmes },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// All photos for this page live in public/images/ — replace the files or change the names here.
const heroPhoto = { src: "/images/aiu0.jpg", alt: "Students at Al Bukhary International University" };
const exp = [
  { src: "/images/AIU1.jpg", alt: "Campus life at AIU" },
  { src: "/images/AIU3.jpg", alt: "Student community" },
  { src: "/images/AIU4.jpg", alt: "Academic environment" },
  { src: "/images/AIU6.JPG", alt: "Cultural diversity" },
];

export default function ScholarshipPage() {
  const facts = [
    { icon: Wallet, k: "Full Scholarship", v: "Tuition, accommodation & meal allowance (as published by AIU)" },
    { icon: GraduationCap, k: "Partial Scholarship", v: "One or more components of the full package" },
    { icon: Users, k: "Applicant age", v: "17–20 (currently published)" },
    { icon: Check, k: "Entry CGPA", v: "Minimum 2.80 (currently published)" },
  ];
  return (
    <>
      <section className="bg-brand-deep relative isolate overflow-hidden pb-20 pt-36 text-ivory sm:pt-44 lg:pb-28">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="drift absolute -right-32 -top-40 -z-10 size-[34rem] rounded-full bg-maroon/70 blur-3xl" />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow mb-6 text-gold">Scholarship support</p>
            <h1 className="display-xl">YOUR FUTURE STARTS AT AIU.</h1>
            <span className="gold-rule mt-8" />
            <p className="lead mt-8 max-w-xl text-ivory/85">A helping hand for aspiring Sri Lankan students pursuing educational opportunities at Al Bukhary International University, Malaysia.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact?subject=scholarship" className="btn btn-gold">Get Application Guidance</Link>
              <a href="#process" className="btn btn-outline-light">See the process</a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-lg">
            <div aria-hidden className="absolute -bottom-5 -right-5 h-full w-full border border-gold/60" />
            <div className="relative aspect-[4/5] overflow-hidden shadow-lift">
              <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="32rem" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/40 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-gold/20 py-5">
        <p className="container-x flex items-start gap-3 text-sm font-semibold text-wine">
          <Info className="mt-0.5 size-5 shrink-0" />
          SLSA is a student association. It does not award scholarships, make admission decisions or act as AIU&apos;s official admissions authority. All decisions belong to AIU.
        </p>
      </section>

      <section className="bg-ivory pt-16">
        <div className="container-x">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, k, v }) => (
              <StaggerItem key={k} className="card p-6">
                <Icon className="size-7 text-maroon" strokeWidth={1.5} />
                <h3 className="display-sm mt-4 text-burgundy">{k}</h3>
                <p className="mt-2 text-sm text-ink/70">{v}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-4 text-xs text-muted">Summary of AIU&apos;s published information — always confirm current details with AIU.</p>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="About AIU scholarship opportunities" title="Scholarships are awarded by AIU">
              AIU offers scholarship opportunities to eligible students through its official scholarship and admission process.
            </SectionHeading>
            <Reveal className="mt-8 space-y-4">
              <p className="text-sm text-muted">Actual awards and eligibility are determined by AIU. No specific scholarship amount is promised or implied.</p>
              <a href={officialLinks.scholarship} {...ext} className="btn btn-maroon">AIU Scholarship Page <ArrowUpRight className="size-4" /></a>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="Eligibility guidance" title="What AIU currently publishes" />
            <Reveal className="mt-8">
              <ul className="space-y-3">
                {["Age requirements", "Marital status", "Household income criteria", "Academic entry requirements"].map((x) => (
                  <li key={x} className="flex items-center gap-3 font-semibold text-burgundy"><Check className="size-5 text-lanka-green" />{x}</li>
                ))}
              </ul>
              <p className="mt-6 text-ink/80">
                AIU&apos;s currently published information lists international scholarship applicants aged <strong>17–20</strong> and a minimum undergraduate entry CGPA of <strong>2.80</strong>, subject to programme requirements and the current scholarship criteria.
              </p>
              <p className="mt-4 text-sm text-muted">A general entry requirement is not a guaranteed scholarship qualification.</p>
              <div role="note" className="mt-6 flex gap-4 rounded-2xl border border-lanka-orange/50 bg-white p-5">
                <AlertTriangle className="mt-0.5 size-6 shrink-0 text-lanka-orange" />
                <p className="text-sm font-semibold text-burgundy">Eligibility criteria may change between intakes. Always verify your eligibility with AIU&apos;s official Scholarship Unit before applying.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="process" className="bg-brand-deep relative isolate overflow-hidden py-24 text-ivory sm:py-32">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x">
          <SectionHeading eyebrow="Application process" title="Five steps to apply" tone="dark" />
          <ol className="relative mt-16 grid gap-8 lg:grid-cols-5">
            <span aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.1} className="relative">
                <span className="relative z-10 grid size-16 place-items-center rounded-full border border-gold bg-burgundy font-display text-xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <p className="eyebrow mt-5 !text-[0.62rem] text-gold">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="display-sm mt-1 uppercase tracking-wide">{s.t}</h3>
                <p className="mt-3 text-sm text-ivory/75">{s.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-14 rounded-2xl border border-gold/30 bg-white/5 p-5 text-sm text-ivory/85">The final decision belongs to AIU.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Required documents" title="Your document checklist" />
            <Stagger className="mt-8 space-y-3">
              {docs.map((d) => (
                <StaggerItem key={d} className="flex items-center gap-4 rounded-2xl border border-line bg-ivory px-5 py-3.5">
                  <FileText className="size-5 shrink-0 text-maroon" strokeWidth={1.6} /><span className="font-semibold text-burgundy">{d}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <p className="mt-6 text-sm text-muted">Documents must meet the university&apos;s requirements and may need English translations.</p>
            <a href={officialLinks.documents} {...ext} className="btn btn-outline-maroon mt-6">Official document list <ArrowUpRight className="size-4" /></a>
          </div>
          <div>
            <SectionHeading eyebrow="Why SLSA can help" title="Peer support from students who&apos;ve been there" />
            <Reveal className="mt-8">
              <p className="text-ink/80">SLSA may help prospective applicants by:</p>
              <ul className="mt-4 space-y-3">{help.map((h) => <li key={h} className="flex gap-3 text-ink/85"><Check className="mt-1 size-5 shrink-0 text-lanka-green" />{h}</li>)}</ul>
              <p className="mt-6 rounded-2xl bg-gold/20 p-5 text-sm font-semibold text-wine">SLSA does not make scholarship decisions, guarantee admissions, or provide preferential university processing.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Student experience" title="Life at AIU">
            Campus life, accommodation, academics, community, cultural diversity and orientation — a glimpse of what awaits you as a student at AIU.
          </SectionHeading>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exp.map((img, i) => (
              <Reveal key={img.src} delay={(i % 4) * 0.08} className="relative aspect-[4/5] overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="zoom-img object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Official AIU resources" title="Always go to the source" />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {resources.map((r) => (
              <Reveal as="li" key={r.u}>
                <a href={r.u} {...ext} className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-ivory p-6 transition hover:border-maroon hover:shadow-card">
                  <span><span className="block font-display text-lg font-semibold text-burgundy">{r.t}</span><span className="break-all text-xs text-muted">{r.u}</span></span>
                  <ArrowUpRight className="size-5 shrink-0 text-maroon transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand relative isolate overflow-hidden py-24 text-center text-ivory">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x">
          <Reveal>
            <h2 className="display-lg">Need Guidance? We Are Here to Help.</h2>
            <Link href="/contact?subject=scholarship" className="btn btn-gold mt-9">Contact SLSA</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
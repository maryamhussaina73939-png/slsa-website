import type { Metadata } from "next";
import { ArrowUpRight, Globe } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Meet the Creator",
  description: "Meet Maryam Hussaina, the designer and developer of the SLSA digital platform.",
  alternates: { canonical: "/developer" },
};

// ───── EDIT THESE ─────
// Photo: save your picture as public/images/maryam.jpg (portrait, 4:5 works best)
const photo = { src: "/images/DEV.jpeg", alt: "Portrait of Maryam Hussaina" };
// Links: paste the full address. Leave "" if not ready yet.
const links = {
  github: "",
  linkedin: "",
  portfolio: "",
};
// ──────────────────────

const btnClass =
  "inline-flex items-center gap-2 rounded-full border border-maroon/40 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-maroon transition-colors";

function LinkBtn({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  if (!href) {
    return (
      <span aria-disabled="true" className={`${btnClass} opacity-50`}>
        {icon}{label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btnClass} hover:bg-maroon hover:text-ivory`}
    >
      {icon}{label}<ArrowUpRight className="size-4" />
    </a>
  );
}

export default function DeveloperPage() {
  return (
    <>
      <PageHero eyebrow="Meet the creator" title="THE MIND BEHIND THE DIGITAL EXPERIENCE" />

      <section className="section bg-ivory">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[22rem_1fr]">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden shadow-lift">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="22rem" className="object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display-lg text-burgundy">Maryam Hussaina</h2>
            <p className="eyebrow mt-3 text-maroon">Website Designer &amp; Developer | Computer Science Undergraduate</p>
            <span className="gold-rule mt-6" />

            <div className="mt-8 space-y-5 text-ink/80">
              <p className="lead">
                Maryam Hussaina is a final-year Computer Science student at the School of Computing and Informatics (SCI), Al Bukhary International University (AIU), Malaysia, with a passion for technology, creativity and digital innovation.
              </p>
              <p>
                As the designer and developer of the Sri Lankan Students Association (SLSA) website, she transformed an idea into a comprehensive digital platform that brings the association&apos;s identity, history, leadership, activities and resources together in one place.
              </p>
              <p>
                Combining technical knowledge with creative thinking, she approached this project with a vision to build more than just a website — a meaningful digital space that celebrates Sri Lankan heritage, strengthens community connections and preserves the association&apos;s legacy for future generations.
              </p>
              <p>
                From conceptualising the user experience and designing the interface to developing and bringing the platform to life, she took on the project with dedication, attention to detail and a commitment to creating something that the SLSA community can proudly call its own.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <LinkBtn href={links.github} label="GitHub" icon={<GithubIcon className="size-4" />} />
              <LinkBtn href={links.linkedin} label="LinkedIn" icon={<LinkedinIcon className="size-4" />} />
              <LinkBtn href={links.portfolio} label="Portfolio" icon={<Globe className="size-4" />} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand relative isolate overflow-hidden py-24 text-ivory sm:py-32">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="The project" title="More Than a Website. A Digital Legacy." tone="dark" />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-ivory/90">
            <p className="lead">
              The SLSA website was envisioned as a central digital platform to preserve the association&apos;s journey, showcase its achievements, introduce its leadership and provide valuable information to current and prospective Sri Lankan students at AIU.
            </p>
            <p>
              It reflects the belief that thoughtful design and technology can bring communities closer, preserve their stories and create opportunities for future generations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory text-center">
        <Reveal className="container-x max-w-3xl">
          <p className="font-display text-2xl italic leading-relaxed text-burgundy sm:text-3xl">
            “Designed with creativity. Developed with purpose. Built to bring a community closer.”
          </p>
          <p className="eyebrow mt-8 text-maroon">Designed &amp; Developed by Maryam Hussaina</p>
        </Reveal>
      </section>
    </>
  );
}
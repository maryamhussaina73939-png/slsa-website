import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExecutiveArchive, SubcommitteeArchive } from "@/components/about/CommitteeArchive";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Journey } from "@/components/home/Journey";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { advisor, committees } from "@/data/committees";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover the identity, story, mission, committees and values of the Sri Lankan Students Association (SLSA) at Al Bukhary International University.",
  alternates: { canonical: "/about" },
};

const objectives = [
  "To represent and support the welfare and interests of Sri Lankan students at Albukhary International University.",
  "To promote social responsibility through community service and outreach initiatives.",
  "To preserve and celebrate Sri Lankan cultural heritage and traditions.",
  "To encourage spiritual growth, ethical values, and personal development among members.",
  "To enhance academic awareness, skills development, and career exposure.",
  "To foster unity, leadership, and active engagement within the Sri Lankan student community.",
];

export default function AboutPage() {
  const sessions = [...committees].sort((a, b) => (a.label < b.label ? 1 : -1));
  return (
    <>
      <PageHero eyebrow="Sri Lankan Students Association" title="ABOUT SLSA">
        Discover our identity, our journey, and the people behind our community.
      </PageHero>

      <section id="who-we-are" className="section bg-ivory">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-4 text-maroon">Who we are</p>
            <h2 className="display-lg text-burgundy">A home for Sri Lankan students at AIU</h2>
            <span className="gold-rule mt-6" />
            <p className="lead mt-8 text-ink/80">
              The Sri Lankan Students Association (SLSA) is a student-led community representing Sri Lankan students at Albukhary International University (AIU), located in Alor Setar, Kedah, Malaysia.
            </p>
            <p className="mt-5 text-ink/75">
              More than a platform for connection, SLSA provides a welcoming and supportive environment where students can develop academically, socially, culturally, and personally. Through educational initiatives, cultural celebrations, spiritual programmes, sports, community service, and leadership opportunities, we encourage every member to participate, contribute, and reach their full potential.
            </p>
            <p className="mt-5 text-ink/75">
              Rooted in our shared heritage and strengthened by unity, we strive to create a sense of belonging, foster meaningful connections, and make university life a truly enriching experience for every Sri Lankan student.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo image={{ src: "/images/home.jpeg", alt: "SLSA students at AIU" }} className="aspect-[3/2] rounded-none shadow-lift" sizes="(min-width:1024px) 50vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <Journey id="story" />

      <section id="mission" className="bg-brand relative isolate overflow-hidden py-24 text-ivory sm:py-32">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x grid gap-px overflow-hidden border border-gold/25 bg-gold/20 lg:grid-cols-2">
          <Reveal className="bg-wine/95 p-8 sm:p-12">
            <p className="eyebrow mb-5 text-gold">Our mission</p>
            <span className="mb-6 block h-px w-12 bg-gold/60" />
            <p className="font-display text-xl leading-relaxed text-ivory sm:text-2xl">
              To serve as the official representative body of Sri Lankan students at Albukhary International University; to promote Sri Lanka&apos;s cultural heritage, support the welfare and development of its members, and strengthen unity and friendship while fostering meaningful cross-cultural understanding within the university community.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="bg-wine/95 p-8 sm:p-12">
            <p className="eyebrow mb-5 text-gold">Our vision</p>
            <span className="mb-6 block h-px w-12 bg-gold/60" />
            <p className="font-display text-xl leading-relaxed text-ivory sm:text-2xl">
              To build a united and dynamic community of Sri Lankan students who embody cultural pride, academic excellence, and mutual respect within Albukhary International University.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Objectives" title="What we work towards" />
          <Stagger className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {objectives.map((o, i) => (
              <StaggerItem key={o} className="flex items-start gap-5 border-b border-line py-5">
                <span className="font-display text-4xl font-semibold leading-none text-maroon/80">{String(i + 1).padStart(2, "0")}</span>
                <p className="pt-1 font-semibold text-burgundy">{o}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="executive" className="section bg-ivory !pt-0">
        <div className="container-x">
          <SectionHeading eyebrow="Executive committee members" title="The Leaders Behind SLSA">
            Meet the dedicated student leaders who guide the Sri Lankan Students Association through each academic session. Explore our executive committee archive to discover the individuals who have served, led initiatives, and contributed to the growth of our community.
          </SectionHeading>
          <div className="mt-12"><ExecutiveArchive sessions={sessions} /></div>
        </div>
      </section>

      <section id="subcommittee" className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Subcommittee Members" title="The team behind every Initiative">
            Behind every successful programme is a team committed to making a difference. Our subcommittee members work alongside the executive committee, supporting the planning, coordination, and execution of SLSA activities, events, and community initiatives.
          </SectionHeading>
          <div className="mt-12"><SubcommitteeArchive sessions={sessions.filter((s) => s.id !== "2024-2025")} /></div>
        </div>
      </section>

      <section id="advisor" className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Association Advisor" title="The Guiding Force Behind SLSA" />
          <Reveal className="card mt-12 grid overflow-hidden md:grid-cols-[minmax(0,22rem)_1fr]">
            {/* LEFT: maroon panel with photo + name */}
            <div className="flex flex-col bg-burgundy text-ivory">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={advisor.photo?.src ?? "/images/basheer.png"}
                alt={advisor.photo?.alt ?? advisor.name ?? "SLSA association advisor"}
                  fill
                  sizes="(min-width:768px) 22rem, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center border-t border-gold/40 px-8 py-8 text-center">
                <h3 className="font-display text-2xl font-semibold leading-tight">{advisor.name}</h3>
                <span className="mx-auto my-4 block h-px w-10 bg-gold/70" />
                <p className="text-sm font-semibold text-gold">{advisor.designation}</p>
                {advisor.department && <p className="mt-2 text-xs text-ivory/70">{advisor.department}</p>}
              </div>
            </div>

            {/* RIGHT: details */}
            <div className="p-8 sm:p-12">
              {advisor.bio && advisor.bio.split("\n\n").map((p, i) => (
                <p key={p} className={i === 0 ? "text-ink/80" : "mt-5 text-ink/80"}>{p}</p>
              ))}
              {advisor.role && (
                <>
                  <h4 className="eyebrow mt-8 text-maroon">Role &amp; Contribution to SLSA</h4>
                  <p className="mt-2 text-ink/80">{advisor.role}</p>
                </>
              )}
              {advisor.background && (
                <>
                  <h4 className="eyebrow mt-8 text-maroon">Academic &amp; Professional Background</h4>
                  <ul className="mt-3 space-y-2 text-ink/80">
                    {advisor.background.split("\n").map((line) => {
                      const i = line.indexOf(":");
                      return (
                        <li key={line} className="flex gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{i > -1 ? <><strong className="text-burgundy">{line.slice(0, i + 1)}</strong>{line.slice(i + 1)}</> : line}</span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand relative isolate overflow-hidden py-24 text-center text-ivory">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x">
          <Reveal>
            <h2 className="display-lg">Be part of the story.</h2>
            <Link href="/contact?subject=membership" className="btn btn-gold mt-9">Join Our Community</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
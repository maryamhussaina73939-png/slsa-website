import type { Metadata } from "next";
import { CalendarCheck, Camera, HeartHandshake, Lightbulb } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/animations/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { EventExplorer } from "@/components/events/EventExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { eventStats, eventYears, isCategorySlug, sortedEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events & Projects",
  description: "SLSA's archive of educational, cultural, religious, sports, welfare, fundraising and collaborative events and projects at AIU.",
  alternates: { canonical: "/events" },
};

const pillars = [
  { icon: Lightbulb, t: "Plan with purpose", d: "Every programme starts with a clear goal — whether it is supporting new students, celebrating our heritage or giving back to society." },
  { icon: HeartHandshake, t: "Engage the community", d: "Our subcommittees bring members together, welcome volunteers and partner with other student associations and university units." },
  { icon: CalendarCheck, t: "Deliver with care", d: "From a weekly Bayan to a full performance night, we focus on quality, inclusiveness and respect for the AIU community." },
  { icon: Camera, t: "Document our legacy", d: "Each event is recorded here with its story and photographs so future committees can learn from and build on our work." },
];

// Overview photo: put your file in public/images/comi.jpg
const overviewPhoto = { src: "/images/comi.jpg", alt: "SLSA students at an event" };

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const s = eventStats();
  const impact = [
    { v: 34, l: "Activities documented", sfx: "" },
    { v: s.categories, l: "Activity categories", sfx: "" },
    { v: 150, l: "Students engaged", sfx: "+" },
  ];

  return (
    <>
      <PageHero eyebrow="Our activities" title="EVENTS & PROJECTS">
        Every event tells a story. Every initiative creates an impact.
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Overview" title="An archive of everything we do" />
            <Reveal className="mt-8 space-y-5 text-ink/80">
              <p className="lead">
                The Sri Lankan Students Association (SLSA) actively organises and participates in a diverse range of programmes and initiatives that enrich student life at Al Bukhary International University (AIU). From academic development and cultural celebrations to religious programmes, sporting activities and community service, our activities reflect the interests, values and aspirations of the Sri Lankan student community.
              </p>
              <p>
                Each initiative provides an opportunity for students to connect, develop new skills, celebrate their cultural identity and contribute positively to the wider university community. Through these collective efforts, SLSA continues to foster unity, encourage student engagement and create meaningful experiences beyond the classroom.
              </p>
              <p>
                This page serves as the official archive of SLSA&apos;s events, programmes and projects across different academic sessions. Explore our activities by category or year, discover the purpose behind each initiative and revisit the moments, achievements and experiences that have shaped our association.
              </p>
            </Reveal>
          </div>
         <Reveal className="relative">
  <Image
    src={overviewPhoto.src}
    alt={overviewPhoto.alt}
    width={1600}
    height={1200}
    sizes="(min-width:1024px) 40vw, 100vw"
    className="h-auto w-full rounded-[2rem] shadow-lift"
  />
</Reveal>
        </div>
      </section>

      <section className="bg-brand relative isolate overflow-hidden py-20 text-ivory">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x">
          <dl className="grid gap-10 text-center sm:grid-cols-3">
            {impact.map((i) => (
              <div key={i.l}>
                <dd className="font-display text-6xl font-semibold text-gold-gradient"><CountUp value={i.v} suffix={i.sfx} /></dd>
                <dt className="eyebrow mt-3 text-ivory/85">{i.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="From idea to impact" align="center" />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, t, d }) => (
              <StaggerItem key={t} className="card p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-full bg-maroon/10 text-maroon"><Icon className="size-6" strokeWidth={1.5} /></span>
                <h3 className="display-sm mt-5 text-burgundy">{t}</h3>
                <p className="mt-3 text-sm text-ink/75">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="explore" className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Explore" title="Find an event or project" />
          <div className="mt-12">
            <EventExplorer events={sortedEvents()} years={eventYears()} initialCategory={isCategorySlug(category) ? category : undefined} />
          </div>
        </div>
      </section>

      <section className="bg-brand-deep relative isolate overflow-hidden py-24 text-center text-ivory">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4 text-gold">Get involved</p>
            <h2 className="display-lg">Have an idea, or want to volunteer?</h2>
            <p className="lead mx-auto mt-6 max-w-xl text-ivory/80">Join a subcommittee, propose a programme or collaborate with SLSA on your next initiative.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact?subject=events" className="btn btn-gold">Contact the Events Team</Link>
              <Link href="/contact?subject=collaboration" className="btn btn-outline-light">Collaborate with SLSA</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
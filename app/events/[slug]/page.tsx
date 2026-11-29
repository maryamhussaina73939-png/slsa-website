import type { Metadata } from "next";
import { ArrowLeft, Calendar, Globe, MapPin, Tag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { EventCard } from "@/components/events/EventCard";
import { Gallery } from "@/components/events/Gallery";
import { Photo } from "@/components/ui/Photo";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { eventCategories, events } from "@/data/events";
import { formatDateLabel, getCategory, getEvent, relatedEvents } from "@/lib/events";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => events.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) return {};
  return {
    title: e.title,
    description: e.description,
    alternates: { canonical: `/events/${e.slug}` },
    openGraph: { title: e.title, description: e.description, url: `/events/${e.slug}` },
  };
}

function Bullets({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h2 className="display-sm text-burgundy">{title}</h2>
      <ul className="mt-4 space-y-2 text-ink/80">
        {items.map((i) => <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />{i}</li>)}
      </ul>
    </div>
  );
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) notFound();
  const cat = getCategory(e.category);
  const layout = eventCategories.findIndex((c) => c.slug === e.category) % 3; // vary layouts by category
  const related = relatedEvents(e);

  const meta = (
    <dl className="grid gap-5 sm:grid-cols-2">
      {[
        { icon: Calendar, k: "Date", v: formatDateLabel(e), dim: !e.dateLabel },
        { icon: MapPin, k: "Venue", v: e.venue ?? "Venue not provided", dim: !e.venue },
        ...(e.platform ? [{ icon: Globe, k: "Platform", v: e.platform, dim: false }] : []),
        { icon: Tag, k: "Category", v: cat.title, dim: false },
      ].map(({ icon: Icon, k, v, dim }) => (
        <div key={k} className="flex gap-3">
          <Icon className="mt-1 size-5 shrink-0 text-maroon" strokeWidth={1.6} />
          <div><dt className="eyebrow !text-[0.62rem] text-muted">{k}</dt><dd className={dim ? "text-muted italic" : "font-semibold text-burgundy"}>{v}</dd></div>
        </div>
      ))}
    </dl>
  );

  const body = (
    <div className="space-y-10">
      <p className="lead text-ink/85">{e.description}</p>
      {e.additionalInfo && <p className="rounded-2xl border-l-4 border-gold bg-white p-5 text-sm font-semibold text-burgundy">{e.additionalInfo}</p>}
      {e.note && <p className="text-sm italic text-muted">{e.note}</p>}
      <Bullets title="Purpose & objectives" items={e.purpose} />
      <Bullets title="Activities" items={e.activities} />
      <Bullets title="Outcomes & impact" items={e.outcomes} />
    </div>
  );

  const jsonLd = e.isoDate && {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description,
    startDate: e.isoDate,
    ...(e.isoEndDate ? { endDate: e.isoEndDate } : {}),
    eventAttendanceMode: e.platform ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    organizer: { "@type": "Organization", name: siteConfig.name },
    ...(e.venue ? { location: { "@type": "Place", name: e.venue, address: "Albukhary International University, Alor Setar, Kedah, Malaysia" } } : {}),
  };

  return (
    <article>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}

      {/* Layout 0: split hero · 1: full-width cover · 2: centred editorial */}
      {layout === 0 && (
        <header className="bg-brand-deep relative isolate overflow-hidden pt-32 text-ivory sm:pt-40">
          <div className="pattern-lines absolute inset-0 -z-10" />
          <div className="container-x grid items-end gap-12 pb-16 lg:grid-cols-2">
            <Reveal>
              <Link href="/events" className="link-arrow !text-gold"><ArrowLeft className="size-4" /> All events</Link>
              <p className="eyebrow mt-8 text-gold">{cat.short}</p>
              <h1 className="display-lg mt-4">{e.title}</h1>
            </Reveal>
            <Reveal delay={0.1}><Photo image={e.coverImage} className="aspect-[4/3] rounded-[2rem]" priority label="Event photograph to be added" /></Reveal>
          </div>
        </header>
      )}
      {layout === 1 && (
        <header className="relative">
          <Photo image={e.coverImage} className="h-[62svh] min-h-[26rem] w-full" priority label="Event photograph to be added" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/50 to-burgundy/60" />
          <div className="container-x absolute inset-x-0 bottom-0 pb-14 text-ivory">
            <Link href="/events" className="link-arrow !text-gold"><ArrowLeft className="size-4" /> All events</Link>
            <p className="eyebrow mt-6 text-gold">{cat.short}</p>
            <h1 className="display-lg mt-3 max-w-4xl">{e.title}</h1>
          </div>
        </header>
      )}
      {layout === 2 && (
        <header className="bg-brand-deep relative isolate overflow-hidden pb-20 pt-36 text-center text-ivory sm:pt-44">
          <div className="pattern-lines absolute inset-0 -z-10" />
          <div className="container-x max-w-4xl">
            <Link href="/events" className="link-arrow !text-gold"><ArrowLeft className="size-4" /> All events</Link>
            <p className="eyebrow mt-8 text-gold">{cat.title}</p>
            <h1 className="display-lg mt-4">{e.title}</h1>
            <span className="gold-rule gold-rule-center mt-8" />
          </div>
        </header>
      )}

      <section className="section !pb-10 bg-ivory">
        <div className={layout === 2 ? "container-x max-w-4xl" : "container-x grid gap-14 lg:grid-cols-[1fr_22rem]"}>
          {layout === 2 && <Photo image={e.coverImage} className="mb-12 aspect-[16/9] rounded-[2rem]" label="Event photograph to be added" sizes="(min-width:1024px) 56rem, 100vw" />}
          <Reveal>{body}</Reveal>
          <Reveal delay={0.1} className={layout === 2 ? "mt-12" : ""}>
            <aside className="card h-fit p-7 lg:sticky lg:top-28" aria-label="Event details">{meta}<div className="mt-7 border-t border-line pt-6"><ShareButtons title={e.title} /></div></aside>
          </Reveal>
        </div>
      </section>

      <section className="section !pt-6 bg-ivory" aria-labelledby="gallery-title">
        <div className="container-x">
          <h2 id="gallery-title" className="display-md text-burgundy">Photo gallery</h2>
          <span className="gold-rule mt-4" />
          <div className="mt-8">
            {e.gallery.length > 0 ? (
              <Gallery images={e.gallery} title={e.title} />
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-maroon/30 bg-white/60 p-10 text-center">
                <p className="font-display text-xl text-burgundy">Photographs for this event will be added soon.</p>
                <p className="mt-2 text-sm text-muted">Committee editors can add images to the event&apos;s <code className="rounded bg-ivory px-1.5 py-0.5">gallery</code> list in <code className="rounded bg-ivory px-1.5 py-0.5">data/events.ts</code>.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="display-md text-burgundy">Related events</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">{related.map((r) => <EventCard key={r.slug} event={r} />)}</div>
        </div>
      </section>
    </article>
  );
}

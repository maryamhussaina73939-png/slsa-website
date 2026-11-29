import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/events/EventCard";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredEvents } from "@/lib/events";

export function FeaturedEvents() {
  const list = featuredEvents();
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Featured events" title="Moments worth remembering" />
          <Reveal><Link href="/events" className="btn btn-outline-maroon">View All Events <ArrowRight className="size-4" /></Link></Reveal>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.1}>
              <EventCard event={e} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

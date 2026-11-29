import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getEvent } from "@/lib/events";
import Link from "next/link";

interface Milestone { when: string; title: string; text: string; href?: string }

const ev = (slug: string) => getEvent(slug)!;

/** Verified milestones only (dates exactly as supplied). */
export const milestones: Milestone[] = [
  { when: "2024/2025", title: "SLSA is established", text: "The 2024/2025 committee becomes SLSA's Founding Committee, laying the foundation of the association at AIU.", href: "/about#executive" },
  { when: ev("annual-sports-meet-2-0").dateLabel!, title: ev("annual-sports-meet-2-0").title, text: ev("annual-sports-meet-2-0").description, href: "/events/annual-sports-meet-2-0" },
  { when: ev("ape-rasa-slsa-fundraising-food-stall").dateLabel!, title: ev("ape-rasa-slsa-fundraising-food-stall").title, text: ev("ape-rasa-slsa-fundraising-food-stall").description, href: "/events/ape-rasa-slsa-fundraising-food-stall" },
  { when: ev("mawlidatul-ihsan-2026").dateLabel!, title: ev("mawlidatul-ihsan-2026").title, text: ev("mawlidatul-ihsan-2026").description, href: "/events/mawlidatul-ihsan-2026" },
  { when: ev("awrudu-uthsawaya").dateLabel!, title: "Awrudu Uthsawaya", text: ev("awrudu-uthsawaya").description, href: "/events/awrudu-uthsawaya" },
  { when: ev("slsa-jersey-launch-ceremony").dateLabel!, title: ev("slsa-jersey-launch-ceremony").title, text: ev("slsa-jersey-launch-ceremony").description, href: "/events/slsa-jersey-launch-ceremony" },
  { when: ev("ugreat-traditional-sri-lankan-games-showcase").dateLabel!, title: "Selected for UGREAT", text: ev("ugreat-traditional-sri-lankan-games-showcase").description, href: "/events/ugreat-traditional-sri-lankan-games-showcase" },
  { when: ev("heritage-of-ceylon").dateLabel!, title: "Heritage of Ceylon", text: ev("heritage-of-ceylon").description, href: "/events/heritage-of-ceylon" },
  { when: ev("slsa-committee-election-2026-2027").dateLabel!, title: "New committee elected", text: ev("slsa-committee-election-2026-2027").description, href: "/events/slsa-committee-election-2026-2027" },
];

export function Journey({ id }: { id?: string }) {
  return (
    <section id={id} className="section bg-white">
      <div className="container-x">
        <SectionHeading eyebrow="Our journey" title="Milestones that shaped SLSA">
          From a founding committee to a thriving community — the moments that define our story. SLSA&apos;s 2024/2025 committee is its Founding Committee.
        </SectionHeading>

        <ol className="relative mt-16 space-y-12 before:absolute before:bottom-0 before:left-[0.95rem] before:top-2 before:w-px before:bg-gradient-to-b before:from-gold before:via-gold/50 before:to-transparent md:before:left-1/2">
          {milestones.map((m, i) => {
            const right = i % 2 === 0;
            return (
              <Reveal as="li" key={m.title + m.when} x={right ? 30 : -30} y={10} className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span className="absolute left-0 top-1.5 grid size-8 place-items-center rounded-full border border-gold bg-ivory md:left-1/2 md:-translate-x-1/2">
                  <span className="size-2.5 rounded-full bg-maroon" />
                </span>
                <div className={right ? "md:col-start-2" : "md:col-start-1 md:row-start-1 md:text-right"}>
                  <p className="eyebrow text-maroon">{m.when}</p>
                  <h3 className="display-sm mt-2 text-burgundy">{m.title}</h3>
                  <p className="mt-3 text-sm text-ink/75 sm:text-base">{m.text}</p>
                  {m.href && (
                    <Link href={m.href} className="link-arrow mt-3 text-xs">Read more</Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

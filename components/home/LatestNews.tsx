import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { NewsCard } from "@/components/news/NewsCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sortedNews } from "@/data/news";

export function LatestNews() {
  const [lead, ...rest] = sortedNews().slice(0, 4);
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Latest news & achievements" title="Stories from our community" />
          <Reveal><Link href="/news" className="link-arrow">All news <ArrowRight className="size-4" /></Link></Reveal>
        </div>
        <Reveal className="mt-14"><NewsCard item={lead} featured /></Reveal>
        <div className="mt-14 grid gap-10 border-t border-line pt-12 md:grid-cols-3">
          {rest.map((n, i) => (
            <Reveal key={n.slug} delay={i * 0.1}><NewsCard item={n} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

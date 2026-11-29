import type { Metadata } from "next";
import { NewsExplorer } from "@/components/news/NewsExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { newsCategories, sortedNews } from "@/data/news";

export const metadata: Metadata = {
  title: "News & Achievements",
  description: "Celebrating the milestones, achievements and stories of the Sri Lankan Students Association (SLSA) at AIU.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="SLSA newsroom" title="NEWS & ACHIEVEMENTS">
        Celebrating our milestones, recognising our people, and sharing our journey.
      </PageHero>
      <section className="section bg-ivory">
        <div className="container-x"><NewsExplorer items={sortedNews()} categories={newsCategories} /></div>
      </section>
    </>
  );
}

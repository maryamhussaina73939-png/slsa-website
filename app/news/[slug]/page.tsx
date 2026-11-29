import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { NewsCard } from "@/components/news/NewsCard";
import { Photo } from "@/components/ui/Photo";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { getNews, news, sortedNews } from "@/data/news";
import { getEvent } from "@/lib/events";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => news.map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const n = getNews(slug);
  if (!n) return {};
  return {
    title: n.title,
    description: n.excerpt,
    alternates: { canonical: `/news/${n.slug}` },
    openGraph: { type: "article", title: n.title, description: n.excerpt, publishedTime: n.date, url: `/news/${n.slug}` },
  };
}

export default async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const n = getNews(slug);
  if (!n) notFound();
  const related = sortedNews().filter((x) => x.slug !== n.slug).sort((a, b) => Number(b.category === n.category) - Number(a.category === n.category)).slice(0, 3);
  const ev = n.relatedEventSlug ? getEvent(n.relatedEventSlug) : undefined;

  return (
    <article>
      <header className="bg-brand-deep relative isolate overflow-hidden pb-16 pt-36 text-ivory sm:pt-44">
        <div className="pattern-lines absolute inset-0 -z-10" />
        <div className="container-x max-w-4xl">
          <Link href="/news" className="link-arrow !text-gold"><ArrowLeft className="size-4" /> All news</Link>
          <p className="eyebrow mt-8 flex flex-wrap items-center gap-3 text-gold">{n.category}<span className="h-px w-8 bg-gold" /><time dateTime={n.date} className="text-ivory/80">{formatDate(n.date)}</time></p>
          <h1 className="display-lg mt-5">{n.title}</h1>
        </div>
      </header>

      <div className="container-x -mt-1 max-w-5xl">
        <Photo image={n.coverImage} label="Cover photograph to be added" className="aspect-[16/8] rounded-b-[2rem]" priority sizes="(min-width:1024px) 64rem, 100vw" />
      </div>

      <div className="container-x section !pt-14 max-w-3xl">
        <div className="prose-slsa text-ink/85">{n.body.map((p) => <p key={p}>{p}</p>)}</div>
        {n.photos && n.photos.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">{n.photos.map((p) => <Photo key={p.src} image={p} className="aspect-[4/3] rounded-2xl" />)}</div>
        )}
        {ev && <p className="mt-10 rounded-2xl bg-white p-6 text-sm">Related event: <Link className="font-bold text-maroon underline-offset-4 hover:underline" href={`/events/${ev.slug}`}>{ev.title}</Link></p>}
        <div className="mt-12 border-t border-line pt-8"><ShareButtons title={n.title} /></div>
      </div>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="display-md text-burgundy">Related news</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">{related.map((r, i) => <Reveal key={r.slug} delay={i * 0.08}><NewsCard item={r} /></Reveal>)}</div>
        </div>
      </section>
    </article>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { NewsItem } from "@/types";

export function NewsCard({ item, featured = false, className }: { item: NewsItem; featured?: boolean; className?: string }) {
  return (
    <article className={cn("group flex h-full flex-col", featured && "lg:flex-row lg:gap-10", className)}>
      <Link href={`/news/${item.slug}`} tabIndex={-1} aria-hidden className={cn("block overflow-hidden rounded-[1.5rem]", featured && "lg:w-3/5")}>
        <Photo image={item.coverImage} className={cn(featured ? "aspect-[16/10]" : "aspect-[3/2]")} label="Cover photograph to be added" sizes="(min-width:1024px) 50vw, 100vw" />
      </Link>
      <div className={cn("flex flex-1 flex-col pt-5", featured && "lg:w-2/5 lg:justify-center lg:pt-0")}>
        <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.14em]">
          <span className="text-maroon">{item.category}</span>
          <span className="h-px w-6 bg-gold" />
          <time dateTime={item.date} className="text-muted">{formatDate(item.date)}</time>
        </p>
        <h3 className={cn("mt-3 font-display font-semibold leading-snug text-burgundy", featured ? "display-md" : "text-xl")}>
          <Link href={`/news/${item.slug}`} className="transition-colors hover:text-maroon">{item.title}</Link>
        </h3>
        <p className="mt-3 text-sm text-ink/75 sm:text-base">{item.excerpt}</p>
        <Link href={`/news/${item.slug}`} className="link-arrow mt-5" aria-label={`Read more: ${item.title}`}>
          Read More <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

import type { MetadataRoute } from "next";
import { events } from "@/data/events";
import { news } from "@/data/news";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages = ["", "/about", "/news", "/events", "/scholarship", "/contact", "/developer"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...events.map((e) => ({ url: `${base}/events/${e.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: n.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}

import type { EventCategorySlug, Img } from "@/types";

/**
 * STOCK / PLACEHOLDER IMAGES
 * ------------------------------------------------------------------
 * Every file in /public/stock is a temporary placeholder. To replace one,
 * overwrite the file with the same name (keep the .jpg extension), or point
 * the `src` in the data files (data/*.ts) at your own image.
 *
 *   /stock/<theme>-1..3.jpg   scenes: campus, culture, sport, study,
 *                             community, faith, celebration, nature
 *   /stock/portrait-1..24.jpg people portraits (committee, advisor, testimonials)
 *   /stock/partner-1..4.svg   partner logo placeholders
 */
export type StockTheme = "campus" | "culture" | "sport" | "study" | "community" | "faith" | "celebration" | "nature";

const themes: StockTheme[] = ["campus", "culture", "sport", "study", "community", "faith", "celebration", "nature"];

export const stock = (theme: StockTheme, n: 1 | 2 | 3, alt: string): Img => ({
  src: `/stock/${theme}-${n}.jpg`,
  alt,
  width: 1600,
  height: 1067,
});

export const portrait = (n: number, alt: string): Img => ({
  src: `/stock/portrait-${((n - 1) % 24) + 1}.jpg`,
  alt,
  width: 800,
  height: 1000,
});

export const hero = { src: "/images/hero.JPG", alt: "SLSA students at AIU", width: 1920, height: 1080 };

/** Best matching theme for each event category. */
const categoryTheme: Record<EventCategorySlug, StockTheme> = {
  academic: "study",
  religious: "faith",
  cultural: "culture",
  sports: "sport",
  welfare: "community",
  fundraising: "celebration",
  external: "nature",
  organisational: "campus",
};

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/** 1 cover + 6 distinct gallery photos for an event (placeholders). */
export function eventStock(slug: string, category: EventCategorySlug, title: string) {
  const main = categoryTheme[category];
  const h = hash(slug);
  const order = [main, ...themes.filter((t) => t !== main).sort((a, b) => hash(a + slug) - hash(b + slug))];
  const cover = stock(main, ((h % 3) + 1) as 1 | 2 | 3, `${title} — placeholder cover photo`);
  const seen = new Set<string>([cover.src]);
  const gallery: Img[] = [];
  let i = 0;
  while (gallery.length < 6) {
    const t = order[i % order.length];
    const n = (((h >>> 3) + Math.floor(i / order.length) + i) % 3) + 1;
    const img = stock(t, n as 1 | 2 | 3, `${title} — placeholder photo ${gallery.length + 1}`);
    if (!seen.has(img.src)) {
      seen.add(img.src);
      gallery.push(img);
    }
    i++;
    if (i > 60) break;
  }
  return { cover, gallery };
}

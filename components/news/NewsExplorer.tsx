"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { NewsCard } from "./NewsCard";
import { cn } from "@/lib/utils";
import type { NewsCategory, NewsItem } from "@/types";

const PAGE = 6;

export function NewsExplorer({ items, categories }: { items: NewsItem[]; categories: NewsCategory[] }) {
  const [cat, setCat] = useState<NewsCategory | "all">("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c, items.filter((i) => i.category === c).length])), [items, categories]);
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((i) => (cat === "all" || i.category === cat) && (!t || `${i.title} ${i.excerpt} ${i.category}`.toLowerCase().includes(t)));
  }, [items, cat, q]);

  const chip = (active: boolean) =>
    cn("whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition", active ? "border-maroon bg-maroon text-ivory" : "border-maroon/25 text-maroon hover:border-maroon");

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter news by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={cat === "all"} className={chip(cat === "all")} onClick={() => { setCat("all"); setShown(PAGE); }}>All ({items.length})</button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} className={chip(cat === c)} onClick={() => { setCat(c); setShown(PAGE); }}>{c} ({counts[c]})</button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="news-search" className="sr-only">Search news</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input id="news-search" type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search news…" className="field !pl-11 !pr-10" />
          {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-maroon"><X className="size-4" /></button>}
        </div>
      </div>

      <p role="status" className="mt-6 text-sm text-muted">{filtered.length} {filtered.length === 1 ? "story" : "stories"}</p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[1.5rem] border border-dashed border-maroon/30 p-12 text-center">
          <p className="font-display text-2xl text-burgundy">No stories here yet.</p>
          <p className="mt-2 text-sm text-muted">Try another category or search term — new stories are added as the association grows.</p>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.slice(0, shown).map((n) => (
              <motion.div key={n.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
                <NewsCard item={n} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {filtered.length > shown && (
        <div className="mt-16 text-center">
          <button type="button" className="btn btn-outline-maroon" onClick={() => setShown((s) => s + PAGE)}>Load More</button>
        </div>
      )}
    </div>
  );
}

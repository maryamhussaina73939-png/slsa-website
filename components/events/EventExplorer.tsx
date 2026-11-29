"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, Dumbbell, Flag, GraduationCap, HandHeart, Landmark, Moon, Users2, Wallet } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { EventCard } from "./EventCard";
import { eventCategories } from "@/data/events";
import { cn } from "@/lib/utils";
import type { EventCategorySlug, SlsaEvent } from "@/types";

const icons = {
  academic: GraduationCap,
  religious: Moon,
  cultural: Flag,
  sports: Dumbbell,
  welfare: HandHeart,
  fundraising: Wallet,
  external: Users2,
  organisational: Landmark,
} as const;

export function EventExplorer({ events, years, initialCategory }: { events: SlsaEvent[]; years: number[]; initialCategory?: EventCategorySlug }) {
  const [cat, setCat] = useState<EventCategorySlug | "all">(initialCategory ?? "all");
  const [year, setYear] = useState<"all" | "unconfirmed" | number>("all");

  const select = useCallback((c: EventCategorySlug | "all") => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", c);
    window.history.replaceState(null, "", url);
  }, []);

  const counts = useMemo(() => Object.fromEntries(eventCategories.map((c) => [c.slug, events.filter((e) => e.category === c.slug).length])), [events]);
  const filtered = useMemo(
    () =>
      events.filter(
        (e) =>
          (cat === "all" || e.category === cat) &&
          (year === "all" || (year === "unconfirmed" ? e.year === null : e.year === year)),
      ),
    [events, cat, year],
  );
  const activeCat = eventCategories.find((c) => c.slug === cat);
  const layoutFor = (i: number): "wide" | "default" => (i < 0 ? "wide" : "default"); // uniform grid; wide variant available for future use

  return (
    <div>
      <div role="group" aria-label="Filter events by category" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button type="button" aria-pressed={cat === "all"} onClick={() => select("all")} className={cn("flex items-center gap-3 rounded-2xl border p-4 text-left transition", cat === "all" ? "border-maroon bg-maroon text-ivory" : "border-line bg-white hover:border-maroon")}>
          <Camera className="size-6 shrink-0" strokeWidth={1.4} />
          <span><span className="block text-sm font-bold">All activities</span><span className="text-xs opacity-75">{events.length} records</span></span>
        </button>
        {eventCategories.map((c) => {
          const Icon = icons[c.slug];
          const active = cat === c.slug;
          return (
            <button key={c.slug} type="button" aria-pressed={active} onClick={() => select(c.slug)} className={cn("flex items-center gap-3 rounded-2xl border p-4 text-left transition", active ? "border-maroon bg-maroon text-ivory" : "border-line bg-white hover:border-maroon")}>
              <Icon className={cn("size-6 shrink-0", active ? "text-gold" : "text-maroon")} strokeWidth={1.4} />
              <span><span className="block text-sm font-bold leading-snug">{c.title}</span><span className="text-xs opacity-75">{counts[c.slug]} {counts[c.slug] === 1 ? "record" : "records"}</span></span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <p role="status" className="text-sm font-semibold text-burgundy">
          {filtered.length} {filtered.length === 1 ? "activity" : "activities"}
          {activeCat ? ` · ${activeCat.short}` : ""}
        </p>
        <div className="flex items-center gap-3">
          <label htmlFor="year-filter" className="eyebrow text-muted">Year</label>
          <select id="year-filter" className="field !min-h-11 !w-auto !py-2 pr-8" value={String(year)} onChange={(e) => { const v = e.target.value; setYear(v === "all" || v === "unconfirmed" ? v : Number(v)); }}>
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
            <option value="unconfirmed">Date not provided / unconfirmed</option>
          </select>
        </div>
      </div>
      {activeCat && <p className="mt-6 max-w-2xl text-ink/75">{activeCat.blurb}</p>}

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[1.5rem] border border-dashed border-maroon/30 p-12 text-center">
          <p className="font-display text-2xl text-burgundy">No activities match these filters.</p>
          <button type="button" className="btn btn-outline-maroon mt-6" onClick={() => { select("all"); setYear("all"); }}>Reset filters</button>
        </div>
      ) : (
        <motion.div layout className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((e, i) => (
              <motion.div key={e.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }} className={layoutFor(i) === "wide" && cat === "all" ? "lg:col-span-2" : ""}>
                <EventCard event={e} variant={layoutFor(i) === "wide" && cat === "all" ? "wide" : "default"} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

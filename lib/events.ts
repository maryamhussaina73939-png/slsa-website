import { eventCategories, events } from "@/data/events";
import type { EventCategory, EventCategorySlug, SlsaEvent } from "@/types";

export const getCategory = (slug: EventCategorySlug): EventCategory =>
  eventCategories.find((c) => c.slug === slug) ?? eventCategories[0];

export const isCategorySlug = (v: string | undefined): v is EventCategorySlug =>
  !!v && eventCategories.some((c) => c.slug === v);

/** Dated events newest-first, undated events last (kept in supplied order). */
export function sortedEvents(list: SlsaEvent[] = events): SlsaEvent[] {
  const dated = list.filter((x) => x.isoDate).sort((a, b) => (b.isoDate! > a.isoDate! ? 1 : -1));
  const undated = list.filter((x) => !x.isoDate);
  return [...dated, ...undated];
}

export const getEvent = (slug: string) => events.find((x) => x.slug === slug);

export function eventYears(): number[] {
  return Array.from(new Set(events.map((x) => x.year).filter((y): y is number => y !== null))).sort(
    (a, b) => b - a,
  );
}

export function relatedEvents(ev: SlsaEvent, limit = 3): SlsaEvent[] {
  const same = sortedEvents(events.filter((x) => x.category === ev.category && x.slug !== ev.slug));
  if (same.length >= limit) return same.slice(0, limit);
  const others = sortedEvents(events.filter((x) => x.category !== ev.category && x.slug !== ev.slug));
  return [...same, ...others].slice(0, limit);
}

export const featuredEvents = () =>
  events.filter((x) => x.featured).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const eventStats = () => ({
  total: events.length,
  categories: eventCategories.length,
  datedYears: eventYears().length,
});

export const formatDateLabel = (ev: SlsaEvent) => ev.dateLabel ?? "Date not provided";
export const formatVenue = (ev: SlsaEvent) => ev.venue ?? ev.platform ?? "Venue not provided";

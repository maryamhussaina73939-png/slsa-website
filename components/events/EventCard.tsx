import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getCategory, formatDateLabel } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { SlsaEvent } from "@/types";

export function EventCard({ event, variant = "default", className }: { event: SlsaEvent; variant?: "default" | "wide" | "tall"; className?: string }) {
  const cat = getCategory(event.category);
  const aspect = variant === "tall" ? "aspect-[4/5]" : variant === "wide" ? "aspect-[16/10]" : "aspect-[4/3]";
  return (
    <article className={cn("group card flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:shadow-lift", className)}>
      <Link href={`/events/${event.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden>
        <Photo image={event.coverImage} className={aspect} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
        <span className="absolute left-4 top-4 rounded-full bg-burgundy/90 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur">
          {cat.short}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-muted">
          <span className="flex items-center gap-1.5"><Calendar className="size-3.5 text-maroon" />{formatDateLabel(event)}</span>
          {event.venue && <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-maroon" />{event.venue}</span>}
        </div>
        <h3 className="display-sm mt-3 text-burgundy">
          <Link href={`/events/${event.slug}`} className="transition-colors hover:text-maroon">{event.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm text-ink/75">{event.description}</p>
        <Link href={`/events/${event.slug}`} className="link-arrow mt-auto pt-5" aria-label={`View event: ${event.title}`}>
          View Event <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

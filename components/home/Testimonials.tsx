"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((v) => (v + d + items.length) % items.length), [items.length]);
  if (items.length === 0) return null;
  const t = items[i];

  return (
    <section className="bg-brand-deep relative isolate overflow-hidden py-24 text-ivory sm:py-32" aria-labelledby="voices-title">
      <div className="pattern-lines absolute inset-0 -z-10" />
      <div className="drift absolute -right-24 top-10 -z-10 size-96 rounded-full bg-maroon/60 blur-3xl" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 text-gold">Our community</p>
          <h2 id="voices-title" className="display-lg">Voices of SLSA</h2>
          <span className="gold-rule gold-rule-center mt-6" />
        </Reveal>

        <div className="mx-auto mt-14 max-w-5xl" role="region" aria-roledescription="carousel" aria-label="Testimonials">
          <AnimatePresence mode="wait">
            <motion.figure key={t.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45 }} aria-live="polite" className="grid items-center gap-8 rounded-[2rem] border border-gold/25 bg-white/[0.04] p-6 backdrop-blur sm:p-10 md:grid-cols-[16rem_1fr] md:gap-12">
              <div className="relative mx-auto aspect-[4/5] w-48 overflow-hidden rounded-t-[8rem] rounded-b-2xl border border-gold/50 md:w-full">
                {t.photo && <Image src={t.photo.src} alt={t.photo.alt} fill sizes="16rem" className="object-cover" />}
              </div>
              <div>
                <Quote className="size-10 text-gold" strokeWidth={1.3} />
             <blockquote className="mt-4 font-display text-base leading-relaxed sm:text-lg">“{t.quote}”</blockquote>
                <figcaption className="mt-7">
                  <span className="block font-bold">{t.name}</span>
                  <span className="text-xs uppercase tracking-[0.18em] text-gold">{t.relation}{t.detail ? ` · ${t.detail}` : ""}</span>
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>
          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-5">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-burgundy"><ChevronLeft className="size-5" /></button>
              <div className="flex gap-2" aria-hidden>
                {items.map((x, n) => <span key={x.id} className={cn("h-1.5 rounded-full transition-all", n === i ? "w-8 bg-gold" : "w-1.5 bg-gold/40")} />)}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-burgundy"><ChevronRight className="size-5" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/types";

/** Responsive photo gallery with an accessible, keyboard-operable lightbox. */
export function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [open, close, step]);

  return (
    <>
      <ul className="columns-2 gap-4 sm:columns-3 [&>li]:mb-4">
        {images.map((img, i) => (
          <li key={img.src} className="break-inside-avoid">
            <button
              type="button"
              className="group relative block w-full overflow-hidden rounded-2xl"
              aria-label={`Open photo ${i + 1} of ${images.length}: ${img.alt}`}
              onClick={(e) => { trigger.current = e.currentTarget; setOpen(i); }}
            >
              <Image src={img.src} alt={img.alt} width={img.width ?? 900} height={img.height ?? 700} sizes="(min-width:640px) 33vw, 50vw" className="zoom-img h-auto w-full" />
              <span className="absolute inset-0 bg-burgundy/0 transition group-hover:bg-burgundy/25" />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            data-lightbox
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo gallery`}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-burgundy/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button ref={closeBtn} type="button" aria-label="Close gallery" onClick={close} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-burgundy"><X className="size-5" /></button>
            {images.length > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-burgundy"><ChevronLeft className="size-5" /></button>
                <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-burgundy"><ChevronRight className="size-5" /></button>
              </>
            )}
            <motion.figure key={open} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={images[open].src} alt={images[open].alt} width={images[open].width ?? 1600} height={images[open].height ?? 1100} sizes="100vw" className="max-h-[80vh] w-auto rounded-xl object-contain" />
              <figcaption className="mt-3 text-center text-sm text-ivory/80">{images[open].alt} · {open + 1}/{images.length}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

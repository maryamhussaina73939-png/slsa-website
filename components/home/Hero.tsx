"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { hero } from "@/lib/stock";
import { siteConfig } from "@/lib/site";
import { useVideoAllowed } from "@/lib/useVideoAllowed";

const marquee = ["Serve With Purpose", "Celebrate Our Heriatage ", "Lead With Intergrity","Inspire Change","Build Unity","Empoer Communities","SLSA"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const yCards = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-10%"]);
  const v = siteConfig.heroVideo;
  const playVideo = useVideoAllowed() && !!(v.src || v.webm);
  const ease = [0.22, 1, 0.36, 1] as const;
  const words = ["SRI LANKAN", "STUDENTS", "ASSOCIATION"];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-burgundy text-ivory">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <Image src={hero.src} alt="" fill priority sizes="100vw" quality={70} className="kenburns object-cover" />
        {playVideo && (
          <video className="absolute inset-0 size-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={v.poster || undefined} aria-hidden>
            {v.webm && <source src={v.webm} type="video/webm" />}
            {v.src && <source src={v.src} type="video/mp4" />}
          </video>
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(57,8,32,0.96)_0%,rgba(74,9,45,0.82)_42%,rgba(105,13,66,0.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-burgundy to-transparent" />
      <div className="pattern-lines absolute inset-0 -z-10" />

      <div className="container-x grid flex-1 items-center gap-10 pb-28 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:pt-36">
        <div>
          <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8 }} className="eyebrow mb-7 flex items-center gap-4 text-gold">
          
            Al Bukhary International University · Malaysia
          </motion.p>

          <h1 className="display-xl">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.08em]">
                <motion.span className={`block ${i === 1 ? "text-gold-gradient" : ""}`} initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ delay: 1.8 + i * 0.12, duration: 1, ease }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.25, duration: 0.9 }} className="lead mt-8 max-w-xl text-ivory/90">
            Bringing Sri Lankan students together through culture, leadership, learning, and meaningful experiences.
          </motion.p>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.9 }} className="mt-6 text-sm font-bold uppercase tracking-[0.34em] text-gold">
            {siteConfig.slogan}
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.55, duration: 0.9 }} className="mt-10 flex flex-wrap gap-4">
            <Link href="/about#story" className="btn btn-gold">Explore Our Journey</Link>
            <Link href="/events" className="btn btn-outline-light">Discover Our Events</Link>
          </motion.div>
        </div>

        {/* Big centred round logo */}
        <motion.div style={{ y: yCards }} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, duration: 1.1, ease }} className="hidden items-center justify-center lg:flex">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full border border-gold/30" />
            <div className="absolute -inset-16 rounded-full border border-gold/15" />
            <Logo size={400} priority className="shadow-lift" />
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-gold/25 bg-burgundy/60 py-4 backdrop-blur" aria-hidden>
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-lg italic text-gold-soft/90">{m}<span className="size-1.5 rounded-full bg-gold" /></span>
          ))}
        </div>
      </div>
    </section>
  );
}
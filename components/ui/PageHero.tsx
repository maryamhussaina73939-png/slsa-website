import { Reveal } from "@/components/animations/Reveal";

/** Shared inner-page hero: deep maroon, ambient glow, large editorial title. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-brand-deep relative isolate overflow-hidden pb-20 pt-36 text-ivory sm:pb-28 sm:pt-44">
      <div className="pattern-lines absolute inset-0 -z-10" />
      <div className="drift absolute -right-32 -top-40 -z-10 size-[34rem] rounded-full bg-maroon/70 blur-3xl" />
      <div className="drift-slow absolute -bottom-48 -left-24 -z-10 size-[28rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-6 text-gold">{eyebrow}</p>
          <h1 className="display-xl max-w-5xl">{title}</h1>
          <span className="gold-rule mt-8" />
          {children && <div className="lead mt-8 max-w-2xl text-ivory/80">{children}</div>}
        </Reveal>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}

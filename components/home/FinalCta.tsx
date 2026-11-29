import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

export function FinalCta() {
  return (
    <section className="bg-brand relative isolate overflow-hidden py-28 text-center text-ivory sm:py-36">
      <div className="pattern-lines absolute inset-0 -z-10" />
      <div className="drift absolute left-1/2 top-0 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-5 text-gold">Serve · Support · Succeed</p>
          <h2 className="display-xl mx-auto max-w-4xl">Together, We Build Our <span className="text-gold-gradient">Legacy.</span></h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/contact?subject=membership" className="btn btn-gold">Join Our Community</Link>
            <Link href="/contact" className="btn btn-outline-light">Contact SLSA</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

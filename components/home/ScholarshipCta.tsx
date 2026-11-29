import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

export function ScholarshipCta() {
  const img = { src: "/images/mmm.png", alt: "SLSA students at AIU" };
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <Reveal className="grid overflow-hidden rounded-[2.5rem] bg-brand text-ivory lg:grid-cols-[5fr_7fr]">
          <div className="px-8 py-14 sm:px-14 sm:py-20">
            <p className="eyebrow mb-4 text-gold">Scholarship support</p>
            <h2 className="display-lg">Your Journey to AIU Starts Here.</h2>
            <p className="lead mt-6 text-ivory/90">Helping aspiring Sri Lankan students understand the application journey, scholarship information, and life at AIU.</p>
            <Link href="/scholarship" className="btn btn-gold mt-9">Explore Scholarship Guidance</Link>
          </div>
          <div className="relative min-h-72 lg:min-h-[26rem]">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover object-center" />
            {/* light fade only on the left edge */}
            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-wine to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
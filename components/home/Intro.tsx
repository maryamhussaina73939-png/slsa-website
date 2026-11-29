import { ArrowRight, BookOpen, Compass, Flag, Handshake, Heart, Sprout, Users } from "lucide-react";
import Link from "next/link";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";

const pillars = [
  { icon: Users, t: "Unity & Belonging" },
  { icon: Flag, t: "Cultural Heritage" },
  { icon: BookOpen, t: "Academic Excellence" },
  { icon: Compass, t: "Leadership & Growth" },
  { icon: Heart, t: "Community Welfare" },
  { icon: Handshake, t: "Student Engagement" },
  { icon: Sprout, t: "Personal Development" },
];

export function Intro() {
  return (
    <section id="intro" className="section relative overflow-hidden bg-ivory">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        {/* LEFT: landscape photo */}
        <div className="relative lg:col-span-6">
          {/* gold offset frame behind the photo */}
          <span className="pointer-events-none absolute -bottom-5 -left-5 hidden h-full w-full border border-gold/60 sm:block" />

          <Parallax offset={30} className="relative">
            <Photo
              image={{ src: "/images/hero.JPG", alt: "SLSA students together" }}
              className="aspect-[3/2] shadow-lift"
              sizes="(min-width:1024px) 50vw, 100vw"
            />
            {/* soft bottom gradient so the badge blends in */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-burgundy/30 to-transparent" />
          </Parallax>

          {/* maroon accent bar, top-right corner */}
          <span className="absolute right-0 top-0 hidden h-24 w-1.5 bg-maroon lg:block" />

          <div className="absolute -bottom-8 -right-4 sm:-right-8">
            <Reveal delay={0.2}><Logo size={120} className="shadow-lift" /></Reveal>
          </div>
        </div>

        {/* RIGHT: text */}
        <div className="lg:col-span-6 lg:pl-8">
          <Reveal>
            <p className="eyebrow mb-4 text-maroon">Who we are</p>
            <h2 className="display-lg text-burgundy">More Than an Association. A Community.</h2>
            <span className="gold-rule mt-6" />
            <p className="lead mt-8 text-ink/80">
              The Sri Lankan Students Association (SLSA) at Albukhary International University is more than a student organization , it is a community built on unity, cultural pride, mutual support, and shared aspirations.
            </p>
            <p className="mt-5 max-w-2xl text-ink/75">
           We bring Sri Lankan students together by creating a welcoming environment where newcomers feel at home, traditions are celebrated, and every member is encouraged to grow, contribute, and thrive throughout their university journey.

Through academic initiatives, cultural celebrations, sports, community outreach, and student welfare programmes, we strive to create meaningful experiences, nurture future leaders, and strengthen the bonds that unite us.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, t }) => (
              <StaggerItem key={t} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-maroon/10 text-maroon"><Icon className="size-[1.1rem]" /></span>
                <span className="text-sm font-bold text-burgundy">{t}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.1} className="mt-12">
            <Link href="/about#story" className="btn btn-maroon">Discover Our Story <ArrowRight className="size-4" /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
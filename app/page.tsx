import type { Metadata } from "next";
import { FeaturedEvents } from "@/components/home/FeaturedEvents";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { LatestNews } from "@/components/home/LatestNews";
import { ScholarshipCta } from "@/components/home/ScholarshipCta";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: { absolute: "Sri Lankan Students Association (SLSA) | Al Bukhary International University" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Stats />
      <FeaturedEvents />
      <LatestNews />
      <Testimonials items={testimonials} />
      <ScholarshipCta />
      <FinalCta />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import "./globals.css";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { BackToTop } from "@/components/animations/BackToTop";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Header } from "@/components/navigation/Header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} (SLSA) | ${siteConfig.university}`,
    template: `%s | SLSA — AIU`,
  },
  description: siteConfig.description,
  applicationName: "SLSA — AIU",
  keywords: ["SLSA", "Sri Lankan Students Association", "Al Bukhary International University", "AIU", "Sri Lankan students Malaysia", "AIU scholarship guidance"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "SLSA — AIU",
    title: `${siteConfig.name} (SLSA)`,
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "SLSA emblem on a maroon background" }],
  },
  twitter: { card: "summary_large_image", title: `${siteConfig.name} (SLSA)`, description: siteConfig.description, images: ["/images/og-image.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#390820",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  alternateName: "SLSA",
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo/slsa-logo.png`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  slogan: siteConfig.slogan,
  parentOrganization: { "@type": "CollegeOrUniversity", name: siteConfig.university, address: { "@type": "PostalAddress", addressLocality: "Alor Setar", addressRegion: "Kedah", addressCountry: "MY" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Loader />
        <SmoothScroll />
        <ScrollProgress />
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </MotionConfig>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

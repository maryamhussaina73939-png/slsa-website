import type { SocialLink } from "@/types";

/**
 * Central configuration: contact details, social links and branding.
 * Edit this file when SLSA's details change. Nothing here is a secret.
 */
export const siteConfig = {
  name: "Sri Lankan Students Association",
  shortName: "SLSA",
  university: "Al Bukhary International University",
  universityShort: "AIU",
  location: "Alor Setar, Kedah, Malaysia",
  slogan: "SERVE. SUPPORT. SUCCEED.",
  description:
    "The official website of the Sri Lankan Students Association (SLSA) at Al Bukhary International University, Alor Setar, Kedah, Malaysia — uniting Sri Lankan students through culture, leadership, learning and service.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "slsa@student.aiu.edu.my",
  /** Supplied by SLSA. Verify against the AIU website before launch (see README). */
  phone: "+94 76 263 0621",
  phoneHref: "+6047300000",
  address: ["Al Bukhary International University", "Alor Setar, Kedah, Malaysia"],
  /** Query used for the embedded map. Confirm the pin before launch. */
  mapQuery: "Albukhary International University, Jalan Tun Abdul Razak, 05200 Alor Setar, Kedah, Malaysia",
  /** Official SLSA WhatsApp number (digits only, with country code). Empty until confirmed. */
  whatsappNumber: "+94 76 263 0621",
  /**
   * Hero background video. Leave `src` empty to use the built-in image-based
   * fallback. Never point this at footage that is not SLSA's own.
   * Place files in /public/videos and /public/images.
   */
  heroVideo: { src: "", webm: "", poster: "" },
  founding: { session: "2024/2025" },
} as const;

/** Only accounts with a verified URL are displayed. Do not invent URLs. */
export const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
  { id: "whatsapp", label: "WhatsApp", url: "https://wa.me/" },
];

export const activeSocials = () => socialLinks.filter((s) => s.url.trim().length > 0);

export const developer = {
  name: "Maryam Hussaina",
  role: "Website Designer & Developer",
  /** Real photograph supplied by the developer, e.g. /images/maryam.jpg. Empty until supplied. */
  photo: "/stock/portrait-24.jpg",
  github: "",
  linkedin: "",
  portfolio: "",
} as const;

export const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about#who-we-are" },
      { label: "Our Story", href: "/about#story" },
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "Executive Committee", href: "/about#executive" },
      { label: "Subcommittee", href: "/about#subcommittee" },
      { label: "Association Advisor", href: "/about#advisor" },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Events & Projects", href: "/events" },
  { label: "Scholarship Support", href: "/scholarship" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const officialLinks = {
  scholarship: "https://aiu.edu.my/scholarship/",
  apply: "https://apply.aiu.edu.my/",
  faq: "https://aiu.edu.my/apply-now/faq/",
  documents: "https://aiu.edu.my/apply-now/submit-documents/",
  programmes: "https://aiu.edu.my/academic-programmes/",
} as const;

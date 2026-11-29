export interface Img {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export type EventCategorySlug =
  | "academic"
  | "religious"
  | "cultural"
  | "sports"
  | "welfare"
  | "fundraising"
  | "external"
  | "organisational";

export interface EventCategory {
  slug: EventCategorySlug;
  title: string;
  short: string;
  blurb: string;
}

export interface SlsaEvent {
  slug: string;
  title: string;
  category: EventCategorySlug;
  description: string;
  /** ISO date (YYYY-MM-DD) of the start. null = not provided / not confirmed. */
  isoDate: string | null;
  /** ISO end date for multi-day events. */
  isoEndDate?: string | null;
  /** Human label exactly as supplied by SLSA. null = "Date not provided". */
  dateLabel: string | null;
  /** Calendar year used by the year filter. null = not confirmed. */
  year: number | null;
  venue: string | null;
  /** Online platform, where relevant (e.g. Google Meet). */
  platform?: string;
  additionalInfo?: string;
  /** Free-form note shown to editors/visitors, e.g. "Year to be confirmed". */
  note?: string;
  coverImage?: Img;
  /** Gallery is kept separate from the description. Empty until photos are supplied. */
  gallery: Img[];
  purpose?: string[];
  activities?: string[];
  outcomes?: string[];
  featured?: boolean;
  featuredOrder?: number;
}

export type NewsCategory =
  | "SLSA Announcements"
  | "Association Achievements"
  | "Student Achievements"
  | "Academic Achievements"
  | "Leadership and Administration"
  | "Community and Social Impact"
  | "Cultural Recognition"
  | "Collaborations and Partnerships";

export interface NewsItem {
  slug: string;
  title: string;
  category: NewsCategory;
  /** ISO publication date */
  date: string;
  excerpt: string;
  body: string[];
  coverImage?: Img;
  photos?: Img[];
  relatedEventSlug?: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  position: string;
  photo?: Img;
  bio?: string;
}

export interface CommitteeSession {
  id: string;
  /** e.g. "2024/2025" */
  label: string;
  founding?: boolean;
  /** Status note, e.g. "Elected 22 November 2026" */
  note?: string;
  executives: CommitteeMember[];
  subcommittee: CommitteeMember[];
}

export interface Advisor {
  name: string | null;
  designation: string | null;
  department: string | null;
  bio: string | null;
  role: string | null;
  background: string | null;
  photo?: Img;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  relation: string;
  detail?: string;
  photo?: Img;
}

export interface Faq {
  q: string;
  a: string;
}

export interface SocialLink {
  id: "facebook" | "instagram" | "linkedin" | "youtube" | "whatsapp";
  label: string;
  /** Leave empty until SLSA supplies the verified URL. */
  url: string;
}

export interface Partner {
  name: string;
  logo?: Img;
  description: string;
  website?: string;
  partnershipType: string;
  support?: string;
}

import { portrait } from "@/lib/stock";
import type { Testimonial } from "@/types";

/**
 * TEMPORARY PLACEHOLDER TESTIMONIALS — replace the names, quotes and photos with
 * real, permission-approved ones (portraits live in /public/stock/portrait-N.jpg).
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Being away from my home country never really felt that far because of SLSA. Through the celebrations, cultural events, friendships and all the little moments, it gave me a chance to stay connected to my roots while creating beautiful memories here at AIU. I’m truly grateful for all the experiences and people who made these university years feel like home.",
    name: "Fathima Safna Manas",
    relation: "SLSA Alumnus",
    detail: "Bachelor in Business Administration(Hons)",
   photo: { src: "/images/safna.jpeg", alt: "Former Member Name" }
  },
  {
    id: "t2",
    quote: "SLSA was my first ever platform to make a difference, and it will always hold a special place in my heart. Watching our little beginning grow into a legacy fills me with immense pride. SLSA taught me the true meaning of patriotism, belonging, and community, and the values it instilled in me will forever remain my foundation.",
    name: "Fathima Wazna Sarafathulla",
    relation: "Former SLSA Secretarey (2024-2025)",
    detail: "Bachelor in Computer Science(Hons)",
    photo: { src: "/images/wazna.jpeg", alt: "Alumni Name" },
  },
  {
    id: "t3",
    quote: "Being a people-oriented person, I always looked for a little piece of home — a buddy to go to TF with, someone to cook home food with, or simply vibe to Tamil songs. I found all of that in SLSA. It's where I found my people, my comfort, and a home away from home.",
    name: "Mohamed Sharaf Sahir",
    relation: "SLSA Alumnus",
    detail: "Bachelor in Computer Science(Hons)",
    photo: { src: "/images/sharaf.jpeg", alt: "Committee Member Name" },
  },
  {
    id: "t4",
    quote: "Being the President of SLSA has been a meaningful and memorable journey. SLSA is more than an association, it is a family that brings us together, celebrates our culture and creates lasting memories. I am proud to be part of this journey and hope we continue to strengthen our Sri Lankan community at AIU.",
    name: "Mohamed Shohan Saleem",
    relation: "SLSA President (2025-2026)",
    detail: "Bachelor in Computer Science(Hons)",
    photo: { src: "/images/shohan.JPG", alt: "Former Member Name" },
  },
];

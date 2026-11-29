import type { Partner } from "@/types";

/**
 * TEMPORARY PLACEHOLDER PARTNERS — replace with verified organisations and their
 * official logos (with permission). Logos: /public/stock/partner-N.svg.
 */
export const partners: Partner[] = [
  { name: "Partner Organisation One", logo: { src: "/stock/partner-1.svg", alt: "Partner One logo placeholder", width: 240, height: 240 }, description: "A short description of the organisation and how it supports Sri Lankan students at AIU.", website: "", partnershipType: "Education Partner", support: "Guidance and information sessions" },
  { name: "Partner Organisation Two", logo: { src: "/stock/partner-2.svg", alt: "Partner Two logo placeholder", width: 240, height: 240 }, description: "A short description of the organisation and the nature of its collaboration with SLSA.", website: "", partnershipType: "Community Partner", support: "Mentoring and networking" },
  { name: "Partner Organisation Three", logo: { src: "/stock/partner-3.svg", alt: "Partner Three logo placeholder", width: 240, height: 240 }, description: "A short description of the organisation and how it supports the association and its students.", website: "", partnershipType: "Welfare Partner", support: "Community welfare initiatives" },
  { name: "Partner Organisation Four", logo: { src: "/stock/partner-4.svg", alt: "Partner Four logo placeholder", width: 240, height: 240 }, description: "A short description of the alumni or professional network that supports SLSA members.", website: "", partnershipType: "Alumni Network", support: "Career insights and alumni talks" },
];

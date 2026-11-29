import { stock } from "@/lib/stock";
import type { Img, NewsCategory, NewsItem } from "@/types";

export const newsCategories: NewsCategory[] = [
  "SLSA Announcements",
  "Association Achievements",
  "Student Achievements",
  "Academic Achievements",
  "Leadership and Administration",
  "Community and Social Impact",
  "Cultural Recognition",
  "Collaborations and Partnerships",
];

/* ─────────────────────────────────────────────────────────────
   NEWS PHOTOS: edit only this list to change photos.
   Save images in /public/images/
   cover   = main photo on the card and top of the article
   gallery = extra photos at the bottom of the article
   Use cover: "" and gallery: [] to keep the placeholder picture.
   ───────────────────────────────────────────────────────────── */
const newsPhotos: Record<string, { cover?: string; gallery?: string[] }> = {
  "heritage-of-ceylon-first-sri-lankan-performance-night": {
    cover: "HOC1.JPG",
    gallery: ["HOC2.JPG", "HOC3.JPG", "HOC4.JPG", "HOC5.JPG", "HOC6.JPG"],
  },
  "slsa-committee-election-2026-2027-held": {
    cover: "ELEC0.JPG",
    gallery: ["ELEC1.JPG", "ELEC2.JPG", "ELEC3.JPG", "ELEC4.JPG", "ELEC5.JPG"],
  },
  "slsa-selected-by-csaa-for-ugreat": {
    cover: "T0.jpeg",
    gallery: ["T1.jpeg", "T2.jpeg", "T3.jpeg"],
  },
  "slsa-and-pakistan-students-association-friendly-badminton": {
    cover: "BAD0.JPG",
    gallery: ["BAD1.JPG", "BAD2.JPG", "BAD3.JPG", "BAD4.JPG", "BAD5.JPG"],
  },
  "slsa-jersey-officially-launched": {
    cover: "J0.JPG",
    gallery: ["J1.JPG", "J2.JPG", "J3.JPG", "J4.JPG", "J5.JPG"],
  },
  "pathway-to-aiu-online-session-for-applicants": {
    cover: "P1.jpeg",
    gallery: ["P1.jpeg", "P2.jpeg", "P3.jpeg"],
  },
};

const img = (file: string, alt: string): Img => ({ src: `/images/${file}`, alt, width: 1600, height: 1067 });

const rawNews: NewsItem[] = [
  {
    slug: "heritage-of-ceylon-first-sri-lankan-performance-night",
    title: "Heritage of Ceylon marks AIU's first Sri Lankan cultural performance night",
    category: "Association Achievements",
    date: "2026-11-21",
    excerpt:
      "A landmark moment for SLSA as Heritage of Ceylon brings Sri Lankan culture, traditions, and artistic expression to the AIU stage for the first time.",
    body: [
      "On 21 November 2026, the Sri Lankan Students Association (SLSA) presented Heritage of Ceylon – A Sri Lankan Performance Night at the AIU Auditorium. Recognised by SLSA as a milestone in the association's journey, the event marked the first Sri Lankan cultural performance night held at Albukhary International University.",
      "The evening celebrated the richness of Sri Lankan heritage through cultural traditions and artistic talents, providing an opportunity to share the country's cultural identity with the wider university community.",
      "Heritage of Ceylon represents an important chapter in SLSA's efforts to preserve cultural heritage, strengthen community identity, and promote cultural appreciation within the university. Event photographs and additional highlights will be added as further materials become available.",
    ],
    relatedEventSlug: "heritage-of-ceylon",
  },
  {
    slug: "slsa-committee-election-2026-2027-held",
    title: "SLSA conducts election for the 2026/2027 Executive Committee",
    category: "Leadership and Administration",
    date: "2026-11-22",
    excerpt:
      "SLSA completes its executive committee election for the 2026/2027 academic session, following a manifesto session where candidates presented their visions and plans.",
    body: [
      "The Sri Lankan Students Association conducted its Executive Committee election on 22 November 2026 at Lecture Theatre 2, Albukhary International University, to select the association's incoming leadership for the 2026/2027 academic session.",
      "The election followed the SLSA Manifesto Session 2026, held on 15 November 2026 at the same venue. During the session, candidates presented their visions, proposed plans, and intended contributions to the association and its members.",
      "The election marks an important part of SLSA's leadership transition and its continued commitment to student representation, organisational development, and active participation within the Sri Lankan student community.",
      "Details of the elected Executive Committee will be published following verification of the official records.",
    ],
    relatedEventSlug: "slsa-committee-election-2026-2027",
  },
  {
    slug: "slsa-selected-by-csaa-for-ugreat",
    title: "SLSA selected to showcase Sri Lankan traditional games at UGREAT",
    category: "Cultural Recognition",
    date: "2026-10-16",
    excerpt:
      "Recognised through its selection by CSAA, SLSA brings traditional Sri Lankan games to UGREAT, sharing the nation's cultural heritage with the wider AIU community.",
    body: [
      "The Sri Lankan Students Association was selected by CSAA to participate in UGREAT on 16 October 2026 at Male MPH, where the association presented a showcase of traditional Sri Lankan games.",
      "The showcase introduced members of the wider university community to traditional forms of Sri Lankan recreation, offering an opportunity to experience an important part of the country's cultural heritage.",
      "SLSA's participation reflects its commitment to preserving and promoting Sri Lankan traditions while contributing to cultural exchange and engagement across the university community.",
    ],
    relatedEventSlug: "ugreat-traditional-sri-lankan-games-showcase",
  },
  {
    slug: "slsa-and-pakistan-students-association-friendly-badminton",
    title: "SLSA and Pakistan Students Association unite for friendly badminton tournament",
    category: "Collaborations and Partnerships",
    date: "2026-10-03",
    excerpt:
      "Bringing students together through sport, SLSA and the Pakistan Students Association organise a friendly badminton tournament centred on friendship, sportsmanship, and unity.",
    body: [
      "On 3 October 2026, the Sri Lankan Students Association and the Pakistan Students Association came together to organise a friendly badminton tournament at the university's Badminton Court.",
      "The event provided an opportunity for Sri Lankan and Pakistani students to connect through sport in a friendly and engaging environment.",
      "Beyond the competition, the initiative aimed to promote friendship, sportsmanship, and unity between the two student communities, highlighting the role of collaborative activities in strengthening relationships across cultural backgrounds.",
    ],
    relatedEventSlug: "slsa-pakistan-students-association-friendly-badminton-tournament",
  },
  {
    slug: "slsa-jersey-officially-launched",
    title: "SLSA officially unveils its association jersey",
    category: "SLSA Announcements",
    date: "2026-07-17",
    excerpt:
      "A new expression of association identity as SLSA introduces its official jersey, representing belonging, shared identity, and unity among its members.",
    body: [
      "The Sri Lankan Students Association held its Jersey Launch Ceremony on 17 July 2026 at Lecture Theatre 2, Albukhary International University, officially introducing the association's jersey.",
      "The jersey represents a shared identity among SLSA members and reflects the importance of unity, belonging, and collective representation within the university community.",
      "The launch marked a meaningful addition to the association's identity, providing members with a shared symbol of their connection to the Sri Lankan student community at AIU.",
    ],
    relatedEventSlug: "slsa-jersey-launch-ceremony",
  },
  {
    slug: "pathway-to-aiu-online-session-for-applicants",
    title: "Pathway to AIU: SLSA hosts online guidance session for Sri Lankan applicants",
    category: "SLSA Announcements",
    date: "2026-06-13",
    excerpt:
      "Supporting prospective students through peer guidance, SLSA hosts an online session covering AIU, the application process, and interview preparation.",
    body: [
      "On 13 June 2026, the Sri Lankan Students Association organised the Pathway to AIU Sharing Session through Google Meet, providing Sri Lankan applicants with peer guidance on studying at Albukhary International University.",
      "The online session covered an introduction to AIU, an overview of the application process, and guidance on interview preparation, helping prospective applicants become more familiar with the university admission journey.",
      "Through this initiative, SLSA aimed to share student perspectives, encourage informed preparation, and support prospective Sri Lankan students as they explore opportunities at AIU.",
      "SLSA's role is limited to peer guidance and information sharing. Official admission and scholarship decisions are made by Albukhary International University. Applicants should refer to the Scholarship Support page and official university resources for authoritative information.",
    ],
    relatedEventSlug: "pathway-to-aiu-sharing-session",
  },
];

export const getNews = (slug: string) => news.find((n) => n.slug === slug);
export const sortedNews = () => [...news].sort((a, b) => (b.date > a.date ? 1 : -1));

const themeFor: Record<string, Parameters<typeof stock>[0]> = {
  "Association Achievements": "culture",
  "Leadership and Administration": "campus",
  "Cultural Recognition": "celebration",
  "Collaborations and Partnerships": "sport",
  "SLSA Announcements": "community",
  "Community and Social Impact": "community",
  "Student Achievements": "study",
  "Academic Achievements": "study",
};

export const news: NewsItem[] = rawNews.map((n, i) => {
  const t = themeFor[n.category];
  const v = ((i % 3) + 1) as 1 | 2 | 3;
  const p = newsPhotos[n.slug];

  const cover = p?.cover ? img(p.cover, n.title) : stock(t, v, `${n.title} — placeholder cover photo`);

  const gallery = p?.gallery?.filter(Boolean).map((f, k) => img(f, `${n.title} — photo ${k + 1}`));
  const photos =
    gallery && gallery.length
      ? gallery
      : [
          stock(t, (((i + 1) % 3) + 1) as 1 | 2 | 3, `${n.title} — placeholder photo 1`),
          stock("campus", (((i + 2) % 3) + 1) as 1 | 2 | 3, `${n.title} — placeholder photo 2`),
        ];

  return { ...n, coverImage: cover, photos };
});
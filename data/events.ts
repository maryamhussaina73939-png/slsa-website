import { eventStock } from "@/lib/stock";
import type { EventCategory, Img, SlsaEvent } from "@/types";

export const eventCategories: EventCategory[] = [
  {
    slug: "academic",
    title: "Academic Development & Educational Support",
    short: "Academic",
    blurb: "Workshops, classes and sessions that strengthen academic excellence and peer learning.",
  },
  {
    slug: "religious",
    title: "Religious & Spiritual Programmes",
    short: "Religious",
    blurb: "Programmes that nurture spiritual awareness, Islamic values and character.",
  },
  {
    slug: "cultural",
    title: "Cultural Programmes & Celebrations",
    short: "Cultural",
    blurb: "Celebrations and showcases of Sri Lankan heritage, traditions and talent.",
  },
  {
    slug: "sports",
    title: "Sports & Recreational Activities",
    short: "Sports",
    blurb: "Tournaments, games and social evenings that build teamwork and friendship.",
  },
  {
    slug: "welfare",
    title: "Community Welfare & Social Responsibility",
    short: "Community",
    blurb: "Initiatives that support students and families in need and welcome newcomers.",
  },
  {
    slug: "fundraising",
    title: "Fundraising & Financial Initiatives",
    short: "Fundraising",
    blurb: "Stalls and drives that sustain SLSA's activities and programmes.",
  },
  {
    slug: "external",
    title: "External Participation & Collaborations",
    short: "Collaborations",
    blurb: "SLSA representing Sri Lankan students at external competitions and festivals.",
  },
  {
    slug: "organisational",
    title: "Organisational Development & Administration",
    short: "Administration",
    blurb: "Elections, sessions and structures that keep the association strong.",
  },
];

/* ─────────────────────────────────────────────────────────────
   EVENT PHOTOS: edit only this list to change photos.
   Save images in /public/images/
   cover   = main photo on the card and top of the event page
   gallery = photos in the gallery on the event page
   Use cover: "" and gallery: [] to keep the placeholder pictures.
   ───────────────────────────────────────────────────────────── */
const eventPhotos: Record<string, { cover?: string; gallery?: string[] }> = {
  // ── Academic
  "mathematics-excellence-workshop": { cover: "MATH0.jpeg", gallery: ["MATH1.jpeg", "MATH2.jpeg", "MATH3.jpeg"] },
  "ielts-preparation-session": { cover: "E0.jpeg", gallery: ["E1.jpeg", "E2.jpeg", "E3.jpeg", "E4.jpeg"] },
  "mathematics-classes-for-foundation-students": { cover: "MATHS.jpeg", gallery: [] },
  "c-programming-classes-for-foundation-students": { cover: "CP0.jpeg", gallery: [] },

  // ── Religiou
  "qalb-mustaeed": { cover: "Q0.jpeg", gallery: ["Q1.jpeg","Q2.jpeg","Q3.jpeg"] },
  "mawlidatul-ihsan-2026": { cover: "I0.JPG", gallery: ["I1.JPG","I2.JPG","I3.JPG","I4.JPG","I5.JPG",] },
  "why-am-i-here-finding-purpose-through-al-istikhlaf": { cover: "QL0.jpeg", gallery: ["QL1.jpeg","QL2.jpeg","QL3.jpeg",] },
  "tahleem-sessions-boys": { cover: "THALIM0.jpeg", gallery: ["THALIM1.jpeg"] },
  "tahleem-sessions-girls": { cover: "LOGO.jpg", gallery: [] },
  "weekly-bayan": { cover: "LOGO.jpg", gallery: [] },

  // ── Cultural
  "awrudu-uthsawaya": { cover: "AV0.jpeg", gallery: ["AV1.jpeg", "AV2.jpeg","AV3.jpeg","AV4.jpeg","AV5.jpeg","AV6.jpeg","AV7.jpeg"] },
  "heritage-of-ceylon": {
    cover: "HOC1.JPG",
    gallery: ["HOC2.JPG", "HOC3.JPG", "HOC4.JPG", "HOC5.JPG", "HOC6.JPG"],
  },
  "ugreat-traditional-sri-lankan-games-showcase": { cover: "T0.jpeg", gallery: ["T1.jpeg", "T2.jpeg","T3.jpeg"] },
  "slsa-jersey-launch-ceremony": { cover: "J0.JPG", gallery: ["J1.JPG", "J2.JPG", "J3.JPG","J4.JPG","J5.JPG"] },
  "ceylora-26": { cover: "C1.jpeg", gallery: ["C2.jpeg", "C3.jpeg", "C4.jpeg"] },
  "aiu-cultural-week-competitions": { cover: "HOME0.jpeg", gallery: ["HOME1.jpeg", "HOME2.jpeg", "HOME3.jpeg","HOME4.jpeg","HOME5.jpeg","HOME6.jpeg","HOME7.jpeg","HOME8.jpeg"] },

  // ── Sports
  "annual-sports-meet-2-0": { cover: "SP0.jpeg", gallery: ["SP1.jpeg", "SP2.jpeg", "SP3.jpeg","SP4.jpeg","SP5.jpeg","SP6.jpeg","SP7.jpeg","SP8.jpeg","SP9.jpeg","SP10.jpeg"] },
  "batch-wise-badminton-tournament": { cover: "BD0.JPG", gallery: ["BD1.JPG", "BD2.JPG","BD3.JPG","BD4.JPG","BD5.JPG","BD6.JPG"] },
  "slsa-pakistan-students-association-friendly-badminton-tournament": { cover: "BAD0.JPG", gallery: ["BAD1.JPG", "BAD2.JPG", "BAD3.JPG", "BAD4.JPG","BAD5.JPG"] },
  "galatta-eve-mini-games": { cover: "G0.JPG", gallery: ["G1.JPG", "G2.JPG", "G3.JPG","G4.JPG","G5.JPG","G6.JPG","G7.JPG"] },
  "movie-night": { cover: "N0.jpeg", gallery: ["N1.jpeg" ,"N3.jpeg","N4.jpeg",] },
  "movie-night-2-0": { cover: "MM0.jpeg", gallery: [ "MM2.jpeg","MM3.jpeg","M4.jpeg","M5.jpeg","M6.jpeg"] },
  // ── Welfare
  "sahur-food-arrangement": { cover: "LOGO.jpg", gallery: [] },
  "sri-lanka-ditwah-flood-relief-initiative": { cover: "DIT.jpeg", gallery: [] },
  "pathway-to-aiu-sharing-session": { cover: "P1.jpeg", gallery: ["P2.jpeg","P3.jpeg"] },
  "sri-lankan-student-volunteer-group": { cover: "LOGO.jpg", gallery: [] },
  "sri-lankan-students-iftar-gathering": { cover: "F0.jpeg", gallery: ["F1.jpeg","F2.jpeg","F4.jpeg","F5.jpg"] },

  // ── Fundraising
  "henna-stall": { cover: "HE0.jpeg", gallery: ["HE1.jpeg","HE2.jpeg"] },
  "ape-rasa-slsa-fundraising-food-stall": { cover: "AR0.jpeg", gallery: ["AR1.jpeg", "AR2.jpeg","AR3.jpeg","AR4.jpeg","AR5.jpeg"] },

  // ── External
  "social-business-project-competition-2026": { cover: "SB0.jpeg", gallery: ["SB1.jpeg", "SB2.jpeg"] },
  "international-paddy-field-festival": { cover: "PD0.jpeg", gallery: ["PD1.jpeg", "PD2.jpeg","PD3.jpeg"] },

  // ── Organisational
  "establishment-of-official-slsa-email": { cover: "LOGO.jpg", gallery: [] },
  "slsa-manifesto-session-2026": { cover: "M0.jpeg", gallery: ["M1.jpeg", "M2.jpeg","M3.jpeg"] },
  "slsa-committee-election-2026-2027": { cover: "ELEC0.JPG", gallery: ["ELEC1.JPG", "ELEC2.JPG","ELEC3.JPG","ELEC4.JPG","ELEC5.JPG"] },
};

const img = (file: string, alt: string): Img => ({ src: `/images/${file}`, alt, width: 1600, height: 1067 });

/**
 * VERIFIED EVENT DATABASE
 * ------------------------------------------------------------------
 * Missing dates/venues are `null` and are shown as "not provided".
 * Add new events by appending an object; detail pages are generated
 * automatically from `slug`.
 */
const e = (ev: Omit<SlsaEvent, "gallery"> & { gallery?: SlsaEvent["gallery"] }): SlsaEvent => ({
  gallery: [],
  ...ev,
});

const rawEvents: SlsaEvent[] = [
  // ───────────── CATEGORY 1 · ACADEMIC ─────────────
  e({
    slug: "mathematics-excellence-workshop",
    title: "Mathematics Excellence Workshop",
    category: "academic",
    description:
      "An academic development initiative designed to strengthen mathematical understanding among Sri Lankan Foundation students. The workshop focuses on building a solid foundation in essential mathematical concepts while encouraging analytical thinking, problem-solving abilities, and greater confidence in academic learning.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "ielts-preparation-session",
    title: "IELTS Preparation Session",
    category: "academic",
    description:
      "An English language development session led by senior students who graduated from the Language Centre. The programme provides guidance on English proficiency and IELTS examination preparation, helping participants become more familiar with the examination format, develop effective preparation strategies, and approach their language assessments with greater confidence.",
    isoDate: "2026-02-07",
    dateLabel: "7 February 2026",
    year: 2026,
    venue: "Block A Hangout Room",
  }),
  e({
    slug: "mathematics-classes-for-foundation-students",
    title: "Mathematics Classes for Foundation Students",
    category: "academic",
    description:
      "A peer-learning initiative established to support newly arrived Foundation students in their mathematical studies. Through additional learning support, the classes aim to reinforce fundamental concepts, address learning difficulties, and help students build the mathematical knowledge and confidence needed for their academic journey.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "c-programming-classes-for-foundation-students",
    title: "C Programming Classes for Foundation Students",
    category: "academic",
    description:
      "An educational initiative introducing Foundation students to the fundamentals of computer programming through C. The classes aim to develop basic programming knowledge, strengthen logical thinking, and familiarise students with essential programming concepts as they build their foundation in computing.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),

  // ───────────── CATEGORY 2 · RELIGIOUS ─────────────
  e({
    slug: "qalb-mustaeed",
    title: "Qalb Mustaeed",
    category: "religious",
    description:
      "A spiritual development programme centred on preparing students mentally, emotionally, and spiritually. Qalb Mustaeed encourages self-discipline, religious awareness, and consistency in spiritual practices, providing an opportunity for students to reflect on their personal development and strengthen their relationship with their faith.",
    isoDate: "2026-02-13",
    dateLabel: "13 February 2026",
    year: 2026,
    venue: "SBSS Building",
  }),
  e({
    slug: "mawlidatul-ihsan-2026",
    title: "Mawidatul Ihsan 2026",
    category: "religious",
    description:
      "A spiritual gathering dedicated to strengthening Islamic awareness, encouraging positive character, and promoting values of compassion, respect, and faith. Mawlidatul Ihsan 2026 brought students together for a meaningful programme of religious reflection and fellowship, followed by an Iftar gathering at the Student Centre.",
    isoDate: "2026-03-07",
    dateLabel: "7 March 2026",
    year: 2026,
    venue: "Auditorium",
    additionalInfo: "Followed by an iftar at the Student Centre.",
    featured: true,
    featuredOrder: 5,
  }),
  e({
    slug: "why-am-i-here-finding-purpose-through-al-istikhlaf",
    title: "Why Am I Here? Finding Purpose Through the Concept of Al-Istikhlaf (SLSA × Al-Qisc)",
    category: "religious",
    description:
      "Organised in collaboration with Al-Qisc, this programme explores the concept of Al-Istikhlaf and encourages students to reflect on their purpose, responsibilities, and role in life. The initiative aims to deepen Islamic understanding, reinforce positive values, and encourage meaningful engagement and unity among students.",
    isoDate: "2026-01-25",
    dateLabel: "25 January 2026",
    year: 2026,
    venue: "Lecture Theatre 2",
  }),
  e({
    slug: "tahleem-sessions-boys",
    title: "Tahleem Sessions – Boys",
    category: "religious",
    description:
      "A series of religious learning sessions organised for male students to strengthen Islamic knowledge and encourage continued spiritual development. The sessions provide an opportunity for participants to deepen their understanding of religious teachings and develop greater awareness of their faith and personal responsibilities.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "tahleem-sessions-girls",
    title: "Tahleem Sessions – Girls",
    category: "religious",
    description:
      "A series of religious learning sessions organised for female students, focusing on strengthening Islamic knowledge and nurturing spiritual growth. The sessions encourage continued learning, reflection, and the development of positive values through a dedicated religious learning environment.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "weekly-bayan",
    title: "Weekly Bayan",
    category: "religious",
    description:
      "A continuing religious knowledge-sharing initiative organised by the SLSA Religious Committee through the association's official WhatsApp channel. Weekly Bayan sessions provide members with regular access to religious reminders and opportunities for reflection, encouraging spiritual awareness and the consistent practice of Islamic values.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
    platform: "Official SLSA WhatsApp channel",
  }),

  // ───────────── CATEGORY 3 · CULTURAL ─────────────
  e({
    slug: "awrudu-uthsawaya",
    title: "Awrudu Uthsawaya – Sri Lankan New Year Celebration",
    category: "cultural",
    description:
      "A celebration of the Sri Lankan New Year, bringing students together to honour the customs, traditions, and cultural heritage of Sri Lanka. Through traditional games and festive activities, Awrudu Uthsawaya creates an opportunity for students to reconnect with their roots, share cultural experiences, and strengthen the bonds of friendship and unity within the community.",
    isoDate: "2026-04-26",
    dateLabel: "26 April 2026",
    year: 2026,
    venue: "Lakeside",
    featured: true,
    featuredOrder: 2,
  }),
  e({
    slug: "heritage-of-ceylon",
    title: "Heritage of Ceylon – A Sri Lankan Performance Night",
    category: "cultural",
    description:
      "A landmark occasion in SLSA's journey, Heritage of Ceylon marked the first Sri Lankan cultural performance night at Albukhary International University. Held at the AIU Auditorium, the evening celebrated the richness of Sri Lankan heritage through cultural traditions and artistic expression, providing a platform to share the community's cultural identity and talents with the wider university community.",
    isoDate: "2026-11-21",
    dateLabel: "21 November 2026",
    year: 2026,
    venue: "Auditorium",
    featured: true,
    featuredOrder: 1,
  }),
  e({
    slug: "ugreat-traditional-sri-lankan-games-showcase",
    title: "UGREAT – Traditional Sri Lankan Games Showcase",
    category: "cultural",
    description:
      "Selected by CSAA to participate in UGREAT, SLSA presented a showcase of traditional Sri Lankan games as part of the university's cultural engagement activities. The initiative introduced the wider AIU community to traditional forms of Sri Lankan recreation, highlighting the country's cultural heritage and creating an opportunity for cross-cultural appreciation.",
    isoDate: "2026-10-16",
    dateLabel: "16 October 2026",
    year: 2026,
    venue: "Male MPH",
  }),
  e({
    slug: "slsa-jersey-launch-ceremony",
    title: "SLSA Jersey Launch Ceremony",
    category: "cultural",
    description:
      "A special milestone in the development of SLSA's visual identity, the Jersey Launch Ceremony officially introduced the association's jersey to its members. The initiative represents a shared sense of belonging, collective identity, and unity among Sri Lankan students, providing a symbol of their connection to the association and the wider university community.",
    isoDate: "2026-07-17",
    dateLabel: "17 July 2026",
    year: 2026,
    venue: "Lecture Theatre 2",
  }),
  e({
    slug: "ceylora-26",
    title: "Ceylora 26 – Seniors' Farewell & Freshers' Night",
    category: "cultural",
    description:
      "A special gathering celebrating new beginnings and meaningful farewells within the Sri Lankan student community. Ceylora 26 brings together newly arrived students and graduating seniors, creating an opportunity to welcome fresh faces, recognise the journey of departing students, and strengthen the connections that unite different generations of the SLSA community.",
    isoDate: "2026-11-19",
    dateLabel: "19 November 2026",
    year: 2026,
    venue: "Auditorium",
    featured: true,
    featuredOrder: 3,
  }),
  e({
    slug: "aiu-cultural-week-competitions",
    title: "AIU Cultural Week Competitions",
    category: "cultural",
    description:
      "SLSA's participation in AIU Cultural Week competitions reflects the association's commitment to representing Sri Lankan students and celebrating cultural diversity within the university. Through involvement in the university's cultural activities, the association encourages student participation, cultural expression, and appreciation of the diverse communities that make up AIU.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),

  // ───────────── CATEGORY 4 · SPORTS ─────────────
  e({
    slug: "annual-sports-meet-2-0",
    title: "Annual Sports Meet 2.0",
    category: "sports",
    description:
      "An initiative dedicated to promoting an active lifestyle and strengthening community spirit through sports and recreational engagement. Annual Sports Meet 2.0 encourages healthy competition, teamwork, leadership, and physical fitness while providing Sri Lankan students with opportunities to connect, participate, and build lasting friendships through sport.",
    isoDate: "2025-12-20",
    isoEndDate: "2025-12-25",
    dateLabel: "20–25 December 2025",
    year: 2025,
    venue: null,
    featured: true,
    featuredOrder: 4,
  }),
  e({
    slug: "batch-wise-badminton-tournament",
    title: "Batch-wise Badminton Tournament",
    category: "sports",
    description:
      "A friendly sporting competition bringing students from different batches together through badminton. The tournament encourages active participation, healthy competition, and interaction among students while creating opportunities to strengthen friendships, develop team spirit, and build a more connected Sri Lankan student community.",
    isoDate: "2026-06-14",
    dateLabel: "14 June 2026",
    year: 2026,
    venue: "Badminton Court",
  }),
  e({
    slug: "slsa-pakistan-students-association-friendly-badminton-tournament",
    title: "SLSA × Pakistan Students Association Friendly Badminton Tournament",
    category: "sports",
    description:
      "A collaborative sporting initiative organised by SLSA and the Pakistan Students Association to strengthen connections between the two student communities. Through a friendly badminton tournament, the programme promotes sportsmanship, mutual respect, friendship, and unity, demonstrating how shared sporting experiences can bring students from different cultural backgrounds together.",
    isoDate: "2026-10-03",
    dateLabel: "3 October 2026",
    year: 2026,
    venue: "Badminton Court",
  }),
  e({
    slug: "galatta-eve-mini-games",
    title: "Galatta Eve – Mini Games",
    category: "sports",
    description:
      "A recreational gathering organised by Sri Lankan freshers, featuring mini games designed to encourage interaction, participation, and friendship among students. Galatta Eve provides a relaxed environment for students to connect, enjoy shared activities, and strengthen the sense of community within the Sri Lankan student population.",
    isoDate: "2026-08-29",
    dateLabel: "29 August 2026",
    year: 2026,
    venue: "Volleyball Court, Male MPH",
  }),
  e({
    slug: "movie-night",
    title: "Movie Night",
    category: "sports",
    description:
      "A social and recreational gathering organised to give Sri Lankan students an opportunity to take a break from their academic routines and spend time together. Movie Night encourages relaxation, social interaction, and friendship, creating a welcoming space for students to connect and enjoy shared experiences.",
    isoDate: "2026-05-09",
    dateLabel: "9 May 2026",
    year: 2026,
    venue: "Auditorium",
  }),
  e({
    slug: "movie-night-2-0",
    title: "Movie Night 2.0",
    category: "sports",
    description:
      "Continuing the spirit of the previous gathering, Movie Night 2.0 brings Sri Lankan students together for another evening of entertainment and social interaction. The programme offers an opportunity to unwind, strengthen friendships, and enjoy a shared recreational experience beyond the classroom.",
    isoDate: "2026-09-05",
    dateLabel: "5 September 2026",
    year: 2026,
    venue: "Auditorium",
  }),

  // ───────────── CATEGORY 5 · WELFARE ─────────────
  e({
    slug: "sahur-food-arrangement",
    title: "Sahur Food Arrangement",
    category: "welfare",
    description:
      "A student welfare initiative organised to support Sri Lankan students during Ramadan by arranging food for Sahur. The initiative reflects SLSA's commitment to looking after the needs of its members and fostering a caring community where students support one another throughout the month of Ramadan.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "sri-lanka-ditwah-flood-relief-initiative",
    title: "Sri Lanka Ditwah Flood Relief Initiative",
    category: "welfare",
    description:
      "A humanitarian initiative undertaken by SLSA in response to the Ditwah floods in Sri Lanka. Through fundraising and the distribution of financial assistance, the association extended support to families affected by the floods. The initiative reflects the community's commitment to compassion, solidarity, and social responsibility beyond the university campus.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
    featured: true,
    featuredOrder: 6,
  }),
  e({
    slug: "pathway-to-aiu-sharing-session",
    title: "Pathway to AIU Sharing Session",
    category: "welfare",
    description:
      "An online information-sharing initiative designed to guide prospective Sri Lankan students interested in studying at Albukhary International University. The session introduces participants to AIU, provides an overview of the application process, and offers peer guidance on interview preparation, helping applicants better understand the steps involved in pursuing their university journey.",
    isoDate: "2026-06-13",
    dateLabel: "13 June 2026",
    year: 2026,
    venue: null,
    platform: "Google Meet",
  }),
  e({
    slug: "sri-lankan-student-volunteer-group",
    title: "Sri Lankan Student Volunteer Group",
    category: "welfare",
    description:
      "A volunteer initiative established to welcome and support newly arrived Sri Lankan students as they begin their journey at Albukhary International University. The group focuses on providing guidance and assistance during the transition into university life, encouraging a supportive environment where newcomers can connect with fellow Sri Lankan students and feel part of the community.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "sri-lankan-students-iftar-gathering",
    title: "Sri Lankan Students' Iftar Gathering",
    category: "welfare",
    description:
      "A community gathering organised during Ramadan in collaboration with a well-wisher, bringing Sri Lankan students together to share an Iftar. The programme provides an opportunity for fellowship, togetherness, and meaningful social connection while strengthening the bonds of unity and friendship within the Sri Lankan student community.",
    isoDate: "2026-02-24",
    dateLabel: "24 February 2026",
    year: 2026,
    venue: "Male MPH",
  }),

  // ───────────── CATEGORY 6 · FUNDRAISING ─────────────
  e({
    slug: "henna-stall",
    title: "Henna Stall",
    category: "fundraising",
    description:
      "A fundraising initiative featuring traditional henna services while celebrating an element of cultural expression. Organised at the university, the stall provided an opportunity for community engagement while generating funds to support SLSA's activities and programmes.",
    isoDate: null,
    dateLabel: "16 and 17 March",
    year: null,
    venue: "18A Hangout Room",
    note: "Year to be confirmed before publication.",
  }),
  e({
    slug: "ape-rasa-slsa-fundraising-food-stall",
    title: "Ape Rasa – SLSA Fundraising Food Stall",
    category: "fundraising",
    description:
      "A food-based fundraising initiative celebrating the flavours of Sri Lanka while supporting the activities and programmes of SLSA. Ape Rasa brought Sri Lankan culinary culture into the university environment through a dedicated food stall, combining cultural appreciation, community engagement, and fundraising for the association.",
    isoDate: "2026-01-05",
    dateLabel: "5 January 2026",
    year: 2026,
    venue: "Convocation Foyer",
  }),

  // ───────────── CATEGORY 7 · EXTERNAL ─────────────
  e({
    slug: "social-business-project-competition-2026",
    title: "Social Business Project Competition 2026",
    category: "external",
    description:
      "SLSA's participation in the Social Business Project Competition 2026, organised by ACE SEDAI, provided an opportunity for the association to engage with social business initiatives beyond its regular campus activities. The participation reflects an interest in broader student engagement and involvement in initiatives connected to social enterprise.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "international-paddy-field-festival",
    title: "International Paddy Field Festival",
    category: "external",
    description:
      "SLSA participated in the International Paddy Field Festival at Matang Kenanga, Kedah, engaging with an event that highlights Malaysian traditional activities and cultural heritage. The participation provided an opportunity for Sri Lankan students to experience local traditions, broaden their cultural exposure, and engage with the wider community beyond the university.",
    isoDate: "2026-04-09",
    isoEndDate: "2026-04-11",
    dateLabel: "9–11 April 2026",
    year: 2026,
    venue: "Matang Kenanga, Kedah",
  }),

  // ───────────── CATEGORY 8 · ORGANISATIONAL ─────────────
  e({
    slug: "establishment-of-official-slsa-email",
    title: "Establishment of Official SLSA Email",
    category: "organisational",
    description:
      "An important step in strengthening the administrative identity and communication structure of the Sri Lankan Students Association. The establishment of an official email account under Albukhary International University provides SLSA with a formal channel for organisational correspondence, communication, and administrative matters.",
    isoDate: null,
    dateLabel: null,
    year: null,
    venue: null,
  }),
  e({
    slug: "slsa-manifesto-session-2026",
    title: "SLSA Manifesto Session 2026",
    category: "organisational",
    description:
      "An important part of SLSA's leadership and governance process, the Manifesto Session 2026 provided candidates for the incoming Executive Committee with an opportunity to present their visions, proposed plans, and intended contributions to the association. The session encouraged transparency, informed participation, and engagement in shaping the future direction of the Sri Lankan student community.",
    isoDate: "2026-11-15",
    dateLabel: "15 November 2026",
    year: 2026,
    venue: "Lecture Theatre 2",
  }),
  e({
    slug: "slsa-committee-election-2026-2027",
    title: "SLSA Committee Election 2026/2027",
    category: "organisational",
    description:
      "The SLSA Committee Election 2026/2027 marked an important stage in the association's leadership transition. Conducted to select the incoming Executive Committee, the election provides a formal opportunity for student representation and participation in determining the association's leadership for the upcoming academic session.",
    isoDate: "2026-11-22",
    dateLabel: "22 November 2026",
    year: 2026,
    venue: "Lecture Theatre 2",
  }),
];

/**
 * Placeholder photos + text are filled in automatically for any event that has
 * none. Your photos from `eventPhotos` (top of this file) replace the placeholders.
 */
const generic: Record<string, { purpose: string[]; activities: string[]; outcomes: string[] }> = {
  academic: {
    purpose: ["Strengthen academic confidence and peer learning", "Support newly arrived students in their studies"],
    activities: ["Guided sessions led by senior students", "Practice exercises and Q&A", "Study tips and shared resources"],
    outcomes: ["Participants gained confidence and practical study strategies", "A stronger culture of peer-to-peer academic support"],
  },
  religious: {
    purpose: ["Nurture spiritual awareness and positive character", "Bring the community together in shared values"],
    activities: ["Talks and guided reflection", "Group recitation and discussion", "Community fellowship"],
    outcomes: ["A more connected and spiritually engaged community", "Lasting habits of reflection and good conduct"],
  },
  cultural: {
    purpose: ["Celebrate and preserve Sri Lankan heritage", "Share our culture with the wider AIU community"],
    activities: ["Traditional performances and displays", "Cultural games and activities", "Food, music and community celebration"],
    outcomes: ["Greater cultural pride and belonging among members", "Wider appreciation of Sri Lankan culture across AIU"],
  },
  sports: {
    purpose: ["Promote fitness, teamwork and friendly competition", "Create relaxed spaces for friendship"],
    activities: ["Matches and mini games", "Team and batch competitions", "Prize-giving and social time"],
    outcomes: ["Stronger friendships across batches", "Active participation and a shared team spirit"],
  },
  welfare: {
    purpose: ["Support students and families in need", "Welcome and guide newcomers"],
    activities: ["Volunteer coordination", "Community gatherings and support drives", "Practical guidance for new students"],
    outcomes: ["Meaningful support delivered to those who needed it", "A caring, welcoming community"],
  },
  fundraising: {
    purpose: ["Raise funds to sustain SLSA programmes", "Promote Sri Lankan culture and cuisine"],
    activities: ["Stall set-up and volunteer shifts", "Sales and community engagement"],
    outcomes: ["Funds raised to support future SLSA activities", "Greater visibility for SLSA across campus"],
  },
  external: {
    purpose: ["Represent Sri Lankan students beyond our association", "Learn from and collaborate with others"],
    activities: ["Team preparation and rehearsal", "Participation and networking"],
    outcomes: ["New experiences, friendships and connections", "Stronger relationships with partner organisations"],
  },
  organisational: {
    purpose: ["Keep the association transparent and well governed", "Prepare future leaders"],
    activities: ["Planning and coordination", "Candidate presentations and voting"],
    outcomes: ["A smooth, fair transition between committees", "A clear mandate for the year ahead"],
  },
};

export const events: SlsaEvent[] = rawEvents.map((ev) => {
  const st = eventStock(ev.slug, ev.category, ev.title);
  const g = generic[ev.category];
  const p = eventPhotos[ev.slug];

  const myCover = p?.cover ? img(p.cover, ev.title) : undefined;
  const myGallery = p?.gallery?.filter(Boolean).map((f, k) => img(f, `${ev.title} — photo ${k + 1}`));

  return {
    ...ev,
    coverImage: myCover ?? ev.coverImage ?? st.cover,
    gallery: myGallery && myGallery.length ? myGallery : ev.gallery.length ? ev.gallery : st.gallery,
    purpose: ev.purpose ?? g.purpose,
    activities: ev.activities ?? g.activities,
    outcomes: ev.outcomes ?? g.outcomes,
  };
});
import { portrait } from "@/lib/stock";
import type { Advisor, CommitteeMember, CommitteeSession } from "@/types";

export const committeeSizes = { executives: 5, subcommittee: 17 } as const;

/**
 * member(id, name, position, photoFile?, bio?)
 * Photos live in /public/images/
 * Use "" as photoFile to show the "Portrait to be added" box.
 */
const member = (id: string, name: string, position: string, photoFile = "", bio?: string): CommitteeMember => ({
  id,
  name,
  position,
  photo: photoFile ? { src: `/images/${photoFile}`, alt: `${name}, ${position}` } : undefined,
  bio,
});

export const committees: CommitteeSession[] = [
  {
    id: "2025-2026",
    label: "2025/2026",
    executives: [
      member("2025-2026-e1", "Mohamed Shohan Saleem", "President", "shohan.JPG"),
      member("2025-2026-e2", "Mohamed Rifkan Mohamed Armash", "Vice President", "armash.JPG"),
      member("2025-2026-e3", "Aysha Shahani Mohammed Asad", "Secretary", "aysha.JPG"),
      member("2025-2026-e4", "Ameer Irshad Mohamed Hamdan", "Treasurer", "hamdan.JPG"),
      member("2025-2026-e5", "Fathima Rushdha Mohamed Rameem", "Treasurer", "rushdha.JPG"),
    ],
    subcommittee: [
      // Media Unit
      member("2025-2026-s1", "Muhammad Rafeek Maryam Hussaina", "Media Unit · Head", "maryam.JPG"),
      member("2025-2026-s2", "Mohammadh Dharik Ayesha Ala", "Media Unit · Member", "alaa.jpeg"),
      member("2025-2026-s3", "Mohammadu Imaadh", "Media Unit · Member", "imaadh.JPG"),
      member("2025-2026-s4", "Fathima Hafsa Raiz", "Media Unit · Member", "HAFSA.jpeg"),
      member("2025-2026-s5", "Akeel Ahamed Mohamed Haris", "Media Unit · Member", "agheel.JPG"),
      // Education Unit
      member("2025-2026-s6", "Ainudeen Hasiyar Hamdha Banu", "Education Unit · Head", "hamdha.JPG"),
      member("2025-2026-s7", "Zainab Mohamed Fazil", "Education Unit · Member", "zaynab.JPG"),
      member("2025-2026-s8", "Mohamed Rilwan Mohamed Usman", "Education Unit · Member", "usmaan.JPG"),
      // Religious Affairs
      member("2025-2026-s9", "Hamthiyas Umair Hamthi", "Religious Affairs · Head", "umair.JPG"),
      member("2025-2026-s10", "Mohamed Risan Fathima Sahdiya", "Religious Affairs · Member", "shahdhiya.JPG"),
      // Welfare and Outreach
      member("2025-2026-s11", "Fathima Asmaa Hassan Shifly", "Welfare and Outreach · Head", "asmaa.JPG"),
      member("2025-2026-s12", "Mohamed Nawfy Fathima Nadha", "Welfare and Outreach · Member", "NADHA.jpeg"),
      member("2025-2026-s13", "Anver Sadath Muhamed Ayaan", "Welfare and Outreach · Member", "ayaan.JPG"),
      member("2025-2026-s14", "Mohamed Rifaz Umar Zayyan", "Welfare and Outreach · Member", "zayyan.JPG"),
      // Sports and Recreation
      member("2025-2026-s15", "Mohammed Aqeel Mohammed Maseeroor", "Sports and Recreation · Head", "akeel.JPG"),
      member("2025-2026-s16", "Hanafy Mohamed Ahmedh", "Sports and Recreation · Member", "hanafy.JPG"),
      member("2025-2026-s17", "Mariyam Nihara Ousmand", "Sports and Recreation · Member", "mariam.JPG"),
    ],
  },
  {
    id: "2024-2025",
    label: "2024/2025",
    founding: true,
    note: "Founding Committee",
    executives: [
      member("2024-2025-e1", "Anshath Ahamed", "President", "ANSHATH.png"),
      member("2024-2025-e2", "Umair Hamthi", "Vice President", "umair.JPG"),
      member("2024-2025-e3", "Fathima Wazna Sarfathulla", "Secretary", "wazna.jpeg"),
      member("2024-2025-e4", "Mohamad Ammar", "Treasurer", "AMMAR.png"),
    ],
    subcommittee: [],
  },
];

/** Session whose executives appear in the homepage "Meet Our Leadership" section. */
export const featuredSessionId = "2025-2026";

/** Replace with the real advisor details supplied by SLSA. */
export const advisor: Advisor = {
  name: "Prof.Dr. Basheer Riskhan",
  designation: "Dean, School of Computing and Informatics | SLSA  Advisor",
  department: "Albukhary International University, Alor Setar, Kedah, Malaysia.",
  bio: "Prof.Dr. Basheer Riskhan is the Dean of the School of Computing and Informatics at Albukhary International University. With over 17 years of academic experience, he brings extensive knowledge and expertise in higher education, research, and academic leadership.\n\nHis research interests span data science, big data analytics, cloud computing, cybersecurity, the Internet of Things (IoT), and applied machine learning. His academic contributions reflect a commitment to technological advancement, research, and knowledge development.",
  role: "As the association's advisor, Dr. Basheer Riskhan provides guidance and support to the SLSA executive committee, contributing to effective leadership, organisational development, and programme planning. He serves as an important link between the association and the university, helping ensure that its initiatives align with university values and objectives.",
  background: [
    "Current Position: Dean, School of Computing and Informatics, Albukhary International University.",
    "Academic Experience: Over 17 years in higher education.",
    "Research Interests: Data Science, Big Data Analytics, Cloud Computing, Cybersecurity, IoT Security, Machine Learning, and Natural Language Processing.",
    "Areas of Expertise: Academic leadership, computing, information technology, and research.",
  ].join("\n"),
  photo: { src: "/images/basheer.png", alt: "Dr. Basheer Riskhan, SLSA Association Advisor" },
};
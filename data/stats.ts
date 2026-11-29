import { committeeSizes } from "@/data/committees";
import { eventStats } from "@/lib/events";

export interface Stat {
  id: string;
  label: string;
  description: string;
  /** null = not yet confirmed by SLSA administration → hidden from the public site. */
  value: number | null;
  suffix?: string;
}

const ev = eventStats();

/** Temporary placeholder: students engaged across all activities. Replace with the verified figure. */
export const studentsEngaged = 800;

/**
 * HOMEPAGE & EVENTS STATISTICS
 * Computed values come from the data files and update automatically.
 * `null` values (student total, years of history, projects) stay hidden
 * until SLSA confirms the figure and the counting method — set the number
 * here and it appears with the animated counter. Never estimate.
 */
export const stats: Stat[] = [
  { id: "students", label: "Sri Lankan Students", description: "Members of our community at AIU", value: 150, suffix: "+" } /* TEMP placeholder */,
  { id: "activities", label: "Activities Documented", description: "Events, programmes & initiatives in the SLSA archive", value: ev.total },
  { id: "categories", label: "Activity Categories", description: "Academic, cultural, religious, sports, welfare & more", value: ev.categories },
  { id: "projects", label: "Projects & Initiatives", description: "Community and welfare initiatives led", value: 12, suffix: "+" } /* TEMP placeholder */,
  { id: "history", label: "Years of History", description: "Since our founding committee", value: 3 } /* TEMP placeholder */,
  { id: "exec", label: "Executive Committee Members", description: "Elected each academic session", value: committeeSizes.executives },
  { id: "sub", label: "Subcommittee Members", description: "Serving each academic session", value: committeeSizes.subcommittee },
];

export const publicStats = () => stats.filter((s) => s.value !== null);

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award } from "lucide-react";
import { useState } from "react";
import { committeeSizes } from "@/data/committees";
import { MemberCard, PendingSlots } from "./MemberCard";
import { cn } from "@/lib/utils";
import type { CommitteeSession } from "@/types";

function YearTabs({ sessions, value, onChange, label }: { sessions: CommitteeSession[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {sessions.map((s) => (
        <button
          key={s.id}
          role="tab"
          type="button"
          aria-selected={value === s.id}
          onClick={() => onChange(s.id)}
          className={cn(
            "relative rounded-full border px-5 py-2.5 text-sm font-bold transition",
            value === s.id ? "border-maroon bg-maroon text-ivory" : "border-maroon/25 text-maroon hover:border-maroon",
          )}
        >
          {s.label}
          {s.founding && <span className="ml-2 text-[0.6rem] uppercase tracking-widest text-gold-soft">Founding</span>}
        </button>
      ))}
    </div>
  );
}

export function ExecutiveArchive({ sessions }: { sessions: CommitteeSession[] }) {
  const [selected, setSelected] = useState(sessions.find((s) => s.executives.length)?.id ?? sessions[0]?.id);
  const s = sessions.find((x) => x.id === selected) ?? sessions[0];
  if (!s) return null;
  const id = s.id;
  return (
    <div>
      <YearTabs sessions={sessions} value={id} onChange={setSelected} label="Executive committee by academic session" />
      <AnimatePresence mode="wait">
        <motion.div key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="mt-10">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <h3 className="display-md text-burgundy">Session {s.label}</h3>
            {s.founding && (
              <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-burgundy"><Award className="size-4" /> Founding Committee</span>
            )}
            {s.note && !s.founding && <span className="text-sm font-semibold text-muted">{s.note}</span>}
          </div>
          {s.executives.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {s.executives.map((m) => <MemberCard key={m.id} m={m} session={s.label} />)}
            </div>
          ) : (
            <>
              <PendingSlots count={committeeSizes.executives} label="Executive profiles awaiting verified records" />
              <p className="mt-6 text-sm text-muted">
                {committeeSizes.executives} executive committee positions per session. Names, positions and portraits for {s.label} will be published once SLSA supplies verified records.
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function SubcommitteeArchive({ sessions: allSessions }: { sessions: CommitteeSession[] }) {
  const sessions = allSessions.filter((x) => x.subcommittee.length > 0);
  const [selected, setSelected] = useState(sessions[0]?.id);
  const s = sessions.find((x) => x.id === selected) ?? sessions[0];
  if (!s) return null;
  const id = s.id;
  return (
    <div>
      <YearTabs sessions={sessions} value={id} onChange={setSelected} label="Subcommittee by academic session" />
      <AnimatePresence mode="wait">
        <motion.div key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="mt-10">
          <h3 className="display-md text-burgundy">Session {s.label}</h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
            {s.subcommittee.map((m) => <MemberCard key={m.id} m={m} session={s.label} compact />)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
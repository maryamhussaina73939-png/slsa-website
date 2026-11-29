import { User } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { CommitteeMember } from "@/types";

export function MemberCard({ m, session, compact = false }: { m: CommitteeMember; session: string; compact?: boolean }) {
  return (
    <article className="group card overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <Photo image={m.photo} label="Portrait to be added" className={compact ? "aspect-square" : "aspect-[4/5]"} sizes="(min-width:1024px) 20vw, 50vw" />
      <div className="p-5">
        <h3 className="display-sm text-burgundy">{m.name}</h3>
        <p className="mt-1 text-sm font-semibold text-maroon">{m.position}</p>
        <p className="eyebrow mt-3 !text-[0.62rem] text-muted">Session {session}</p>
        {m.bio && <p className="mt-3 text-sm text-ink/75">{m.bio}</p>}
      </div>
    </article>
  );
}

export function PendingSlots({ count, label }: { count: number; label: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5" aria-label={label}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="grid aspect-[4/5] place-items-center rounded-[1.25rem] border border-dashed border-maroon/30 bg-white/60 text-center">
          <div className="px-3">
            <User className="mx-auto size-8 text-maroon/40" strokeWidth={1.2} />
            <p className="eyebrow mt-3 !text-[0.6rem] text-muted">Profile pending</p>
          </div>
        </div>
      ))}
    </div>
  );
}

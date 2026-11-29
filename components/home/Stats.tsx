import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";

const items = [
  { id: "students", label: "Sri Lankan Students", description: "Members of our community at AIU", value: 67, suffix: "" },
  { id: "activities", label: "Activities Documented", description: "Events, programmes & initiatives in the SLSA archive", value: 50, suffix: "+" },
  { id: "projects", label: "Projects & Initiatives", description: "Community and welfare initiatives led", value: 6, suffix: "" },
  { id: "history", label: "Years of History", description: "Since our founding committee", value: 2, suffix: "" },
];

export function Stats() {
  return (
    <section className="bg-brand relative isolate overflow-hidden py-24 text-ivory sm:py-32" aria-labelledby="impact-title">
      <div className="pattern-lines absolute inset-0 -z-10" />
      <div className="drift absolute -left-24 top-0 -z-10 size-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 text-gold">Our impact</p>
          <h2 id="impact-title" className="display-lg">A community in numbers</h2>
          <span className="gold-rule gold-rule-center mt-6" />
        </Reveal>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-gold/25 bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className="bg-wine/95 p-8 text-center sm:p-10">
              <dd className="font-display text-6xl font-semibold leading-none text-gold-gradient sm:text-7xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <span className="mx-auto my-5 block h-px w-10 bg-gold/60" />
              <dt className="text-sm font-bold uppercase tracking-[0.14em] text-ivory">{s.label}</dt>
              <p className="mt-2 text-xs leading-relaxed text-ivory/65">{s.description}</p>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
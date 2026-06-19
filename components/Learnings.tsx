import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { learnings } from "@/lib/data";

export function Learnings() {
  return (
    <section id="aprendizados" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Bastidores"
        title="O que a farmácia me ensinou"
        deck="Lições que nenhuma faculdade me deu — e que carrego para tudo que construo."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learnings.map((text, i) => (
          <Reveal key={text} delay={(i % 3) * 0.06}>
            <div className="card h-full p-7 transition-colors hover:border-purple/40">
              <span className="text-sm font-semibold tabular-nums text-purple">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-xl font-medium leading-snug tracking-tight">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

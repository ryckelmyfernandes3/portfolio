import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { learnings } from "@/lib/data";

export function Learnings() {
  return (
    <section id="aprendizados" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="08"
        kicker="Bastidores"
        title="O que a farmácia me ensinou"
        deck="Lições que nenhuma faculdade me deu — e que carrego para tudo que construo."
      />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {learnings.map((text, i) => (
          <Reveal key={text} delay={(i % 5) * 0.06}>
            <div className="card flex h-full flex-col p-7 transition-colors hover:border-purple/40">
              <span className="text-4xl font-semibold leading-none tabular-nums text-purple/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-8 text-lg font-medium leading-snug tracking-tight">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { mindFlow } from "@/lib/data";

export function MindFlow() {
  return (
    <section id="mente" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Como eu penso"
        title="Meu jeito de resolver problemas"
        deck="Não é talento, é método. Quase sempre começa por uma pergunta."
        center
      />

      <div className="mx-auto mt-16 flex max-w-md flex-col items-stretch">
        {mindFlow.map((step, i) => (
          <div key={step}>
            <Reveal delay={Math.min(i, 4) * 0.04}>
              <div className="flex items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:border-purple/50">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-purple/15 text-xs font-semibold text-purple-hover">
                  {i + 1}
                </span>
                <span className="text-base font-medium">{step}</span>
              </div>
            </Reveal>
            {i < mindFlow.length - 1 && (
              <div aria-hidden className="flex justify-center py-1.5">
                <span className="text-line">↓</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

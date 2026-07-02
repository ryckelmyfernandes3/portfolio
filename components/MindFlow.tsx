import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { mindFlow } from "@/lib/data";

export function MindFlow() {
  return (
    <section id="mente" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="03"
        kicker="Como eu penso"
        title="Meu jeito de resolver problemas"
        deck="Não é talento, é método. Quase sempre começa por uma pergunta — e termina em melhoria contínua."
      />

      {/* framework board: grade full-width com linhas finas */}
      <Reveal delay={0.1}>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {mindFlow.map((step, i) => (
            <div key={step} className="relative bg-[#0e0e11] p-8 transition-colors hover:bg-[#131318] sm:p-9">
              <span className="block text-5xl font-semibold leading-none tabular-nums text-purple/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-6 text-lg font-medium tracking-tight">{step}</p>
              {i < mindFlow.length - 1 && (
                <span aria-hidden className="absolute bottom-7 right-7 text-purple/40">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

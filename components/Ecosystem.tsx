import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ecosystem } from "@/lib/data";

export function Ecosystem() {
  return (
    <section id="ecossistema" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Ecossistema"
        title="Peças de uma visão única"
        deck="Cada projeto resolve uma parte da operação. Juntos, formam um sistema que transforma dado operacional em decisão."
        center
      />

      <div className="mx-auto mt-16 max-w-3xl">
        <div className="flex flex-wrap justify-center gap-3">
          {ecosystem.map((name, i) => (
            <Reveal key={name} delay={i * 0.06}>
              <div className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-purple/50">
                {name}
              </div>
            </Reveal>
          ))}
        </div>

        <div aria-hidden className="flex justify-center py-6">
          <span className="text-2xl text-line">↓</span>
        </div>

        <Reveal delay={0.1}>
          <div className="glow-purple rounded-2xl border border-purple/40 bg-purple/[0.06] px-8 py-9 text-center">
            <p className="kicker">Resultado</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Inteligência Operacional
            </p>
            <p className="mx-auto mt-3 max-w-md text-muted">
              Transformar dados operacionais em decisões mais rápidas, seguras e
              orientadas a resultado.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

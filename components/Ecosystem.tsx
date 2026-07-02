import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ecosystem } from "@/lib/data";

export function Ecosystem() {
  return (
    <section id="ecossistema" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="06"
        kicker="Ecossistema"
        title="Peças de uma visão única"
        deck="Cada projeto resolve uma parte da operação. Juntos, formam um sistema que transforma dado em decisão."
      />

      {/* nós conectados em linha (desktop) */}
      <div className="relative mt-16 hidden lg:block">
        <span
          aria-hidden
          className="absolute inset-x-10 top-1/2 h-px bg-gradient-to-r from-purple/40 via-line to-purple/40"
        />
        <div className="relative flex items-center justify-between">
          {ecosystem.map((name, i) => (
            <Reveal key={name} delay={i * 0.07}>
              <div className="card px-7 py-4 text-sm font-medium transition-colors hover:border-purple/50">
                {name}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {/* fallback mobile */}
      <div className="mt-14 flex flex-wrap gap-3 lg:hidden">
        {ecosystem.map((name) => (
          <div key={name} className="card px-5 py-3 text-sm font-medium">
            {name}
          </div>
        ))}
      </div>

      <div aria-hidden className="flex justify-center py-8">
        <span className="text-2xl text-purple/50">↓</span>
      </div>

      {/* convergência: faixa full-width */}
      <Reveal>
        <div className="glow-purple grid gap-8 rounded-2xl border border-purple/40 bg-purple/[0.06] p-10 sm:p-14 lg:grid-cols-[auto_1fr] lg:items-center">
          <div>
            <p className="kicker">Resultado</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Inteligência Operacional
            </p>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted lg:justify-self-end lg:text-right">
            Transformar dados operacionais em decisões mais rápidas, seguras e
            orientadas a resultado.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

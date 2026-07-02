"use client";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CountUp } from "./CountUp";
import { impact } from "@/lib/data";

export function Impact() {
  return (
    <section id="impacto" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="04"
        kicker="Impacto gerado"
        title="Quando a curiosidade vira resultado"
        deck="Sem invenção: gente, processo e número de verdade — na prevenção de perdas de uma rede de farmácias."
      />

      {/* número-pôster */}
      <Reveal>
        <div className="mt-16 flex flex-wrap items-end gap-x-12 gap-y-6">
          <div>
            <p className="kicker text-muted">Antes · por mês</p>
            <p className="mt-2 text-4xl font-semibold text-muted line-through decoration-line sm:text-5xl">
              R$ 8.500
            </p>
          </div>
          <span aria-hidden className="hidden pb-2 text-4xl text-purple sm:block">
            →
          </span>
          <div>
            <p className="kicker">Depois · média mensal</p>
            <p className="mt-2 text-[clamp(3.6rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.03em]">
              <span className="grad-purple">
                R$ <CountUp value={70} />
                k+
              </span>
            </p>
          </div>
        </div>
      </Reveal>

      {/* a história em 4 atos, lado a lado */}
      <div className="mt-16 grid gap-4 lg:grid-cols-4">
        {impact.map((s, i) => {
          const highlight = s.key === "Resultado";
          return (
            <Reveal key={s.key} delay={i * 0.07}>
              <div
                className={`h-full rounded-2xl border p-7 ${
                  highlight ? "glow-purple border-purple/50 bg-purple/[0.07]" : "card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="kicker">{s.key}</p>
                  <span className="text-sm tabular-nums text-muted/60">{i + 1}/4</span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-fg/90">{s.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

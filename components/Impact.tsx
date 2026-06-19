"use client";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CountUp } from "./CountUp";
import { impact } from "@/lib/data";

export function Impact() {
  return (
    <section id="impacto" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Impacto gerado"
        title="Quando a curiosidade vira resultado"
        deck="Sem invenção: gente, processo e número de verdade — na prevenção de perdas das Farmácias Cruzeiro."
      />

      {/* salto de receita */}
      <Reveal>
        <div className="mt-14 flex flex-wrap items-end justify-center gap-x-8 gap-y-3 text-center">
          <div>
            <p className="text-sm text-muted">Antes · por mês</p>
            <p className="mt-1 text-3xl font-semibold text-muted line-through decoration-line sm:text-4xl">
              R$ 8.500
            </p>
          </div>
          <span className="pb-2 text-2xl text-purple">→</span>
          <div>
            <p className="text-sm text-purple-hover">Depois · média mensal</p>
            <p className="mt-1 text-5xl font-bold tracking-tight text-fg sm:text-6xl">
              R$ <CountUp value={70} />
              <span className="text-purple">k+</span>
            </p>
          </div>
        </div>
      </Reveal>

      {/* cards narrativos */}
      <div className="mx-auto mt-14 max-w-readable">
        {impact.map((s, i) => {
          const highlight = s.key === "Resultado";
          return (
            <div key={s.key}>
              <Reveal delay={Math.min(i, 4) * 0.05}>
                <div
                  className={`rounded-2xl border p-6 ${
                    highlight ? "border-purple/50 bg-purple/[0.07]" : "border-line bg-surface"
                  }`}
                >
                  <p className="kicker">{s.key}</p>
                  <p className="mt-2 text-lg leading-relaxed text-fg/90">{s.text}</p>
                </div>
              </Reveal>
              {i < impact.length - 1 && (
                <div aria-hidden className="flex justify-center py-2">
                  <span className="text-line">↓</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

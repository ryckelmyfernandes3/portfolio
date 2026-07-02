import { Reveal } from "./Reveal";

export function Question() {
  return (
    <section id="pergunta" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-24">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold tabular-nums text-purple/70">02</span>
              <span className="kicker">A pergunta que mudou minha carreira</span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-8 text-3xl font-medium leading-[1.15] tracking-tight sm:text-4xl xl:text-[2.9rem]">
              Enquanto muitos enxergavam apenas uma planilha cheia de números, eu me
              perguntava:{" "}
              <span className="grad-purple">existe uma forma melhor de fazer isso?</span>
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Essa pergunta me levou aos dados, à inteligência artificial e ao
              desenvolvimento de sistemas.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <SheetToDashboard />
        </Reveal>
      </div>
    </section>
  );
}

/** Ilustração abstrata: planilha evoluindo para dashboard. */
function SheetToDashboard() {
  return (
    <div className="card p-6 sm:p-8" aria-hidden>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
        {/* planilha */}
        <svg viewBox="0 0 150 140" className="w-full rounded-lg border border-line">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 4 }).map((_, c) => (
              <g key={`${r}-${c}`}>
                <rect x={8 + c * 34} y={10 + r * 21} width="30" height="17" rx="2" fill="none" stroke="#27272a" />
                <rect x={12 + c * 34} y={16 + r * 21} width={5 + ((r * 5 + c * 3) % 16)} height="5" rx="2" fill="#3f3f46" />
              </g>
            ))
          )}
        </svg>

        <div className="grid h-8 w-8 place-items-center rounded-full bg-purple text-white">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </div>

        {/* dashboard */}
        <svg viewBox="0 0 150 140" className="w-full rounded-lg border border-line">
          <defs>
            <linearGradient id="q-bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="58" height="8" rx="3" fill="#3f3f46" />
          <rect x="10" y="24" width="34" height="7" rx="3" fill="#8b5cf6" />
          {[44, 70, 56, 92, 78].map((h, i) => (
            <rect key={i} x={12 + i * 28} y={130 - h} width="18" height={h} rx="3" fill="url(#q-bar)" opacity={0.55 + i * 0.09} />
          ))}
          <path d="M14 92 Q50 60 88 74 T140 48" fill="none" stroke="#a78bfa" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-5 text-center text-xs text-muted">
        da planilha bagunçada ao painel que qualquer um entende
      </p>
    </div>
  );
}

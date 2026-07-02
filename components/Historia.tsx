import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { story, storyPullQuote, journey } from "@/lib/data";

export function Historia() {
  return (
    <section id="historia" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="01"
        kicker="Minha história"
        title="De onde eu venho"
        deck="Antes dos sistemas, vieram as lojas, as pessoas e a curiosidade. Essa parte importa tanto quanto o resto."
      />

      {/* split editorial: citação fixa à esquerda, narrativa à direita */}
      <div className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="border-l-2 border-purple pl-6 text-2xl font-medium italic leading-snug text-fg xl:text-3xl">
              “{storyPullQuote}”
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 text-sm uppercase tracking-[0.16em] text-muted">
              Ituiutaba — MG · Varejo farmacêutico · Dados
            </p>
          </Reveal>
        </div>

        <div className="max-w-[72ch] space-y-6 text-lg leading-[1.85] text-muted">
          {story.map((p, i) => (
            <Reveal key={i} delay={Math.min(i, 3) * 0.03}>
              <p className={i === 0 ? "text-xl text-fg/90" : undefined}>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* a evolução como constelação horizontal */}
      <Reveal>
        <p className="kicker mt-28">A evolução, passo a passo</p>
      </Reveal>
      <div className="relative mt-10">
        <span
          aria-hidden
          className="absolute left-2 right-2 top-[7px] hidden h-px bg-gradient-to-r from-purple/60 via-purple/25 to-transparent lg:block"
        />
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-7">
          {journey.map((step, i) => (
            <li key={step.role} className="relative lg:pt-9">
              <span
                aria-hidden
                className="absolute left-0 top-0 hidden h-[15px] w-[15px] -translate-y-1/2 translate-y-0 rounded-full border-2 border-purple bg-bg shadow-[0_0_12px_2px_rgba(139,92,246,0.45)] lg:block"
              />
              <Reveal delay={Math.min(i, 5) * 0.05}>
                <h3 className="text-base font-semibold tracking-tight">{step.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.learned}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

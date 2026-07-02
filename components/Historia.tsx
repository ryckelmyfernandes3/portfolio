import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { story, storyPullQuote, journey } from "@/lib/data";

export function Historia() {
  const biIndex = story.findIndex((p) => p.includes("Business Intelligence"));

  return (
    <section id="historia" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Minha história"
        title="De onde eu venho"
        deck="Antes dos sistemas, vieram as lojas, as pessoas e a curiosidade. Essa parte importa tanto quanto o resto."
      />

      {/* narrativa */}
      <div className="mt-14 max-w-readable space-y-6 text-lg leading-[1.8] text-muted">
        {story.map((p, i) => (
          <Reveal key={i} delay={Math.min(i, 3) * 0.03}>
            <p className={i === 0 ? "text-fg/90" : undefined}>{p}</p>
            {i === biIndex && (
              <p className="!mt-10 border-l-2 border-purple pl-6 text-xl font-medium italic leading-snug text-fg">
                {storyPullQuote}
              </p>
            )}
          </Reveal>
        ))}
      </div>

      {/* evolução — timeline */}
      <Reveal>
        <p className="kicker mt-20">A evolução, passo a passo</p>
      </Reveal>
      <ol className="relative mt-8 max-w-readable">
        <span
          aria-hidden
          className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-purple/60 via-line to-transparent"
        />
        {journey.map((step, i) => (
          <li key={step.role} className="relative pl-10 pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-purple bg-bg shadow-[0_0_12px_2px_rgba(139,92,246,0.45)]"
            />
            <Reveal delay={Math.min(i, 4) * 0.05}>
              <h3 className="text-lg font-semibold tracking-tight">{step.role}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{step.learned}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

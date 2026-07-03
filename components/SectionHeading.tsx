import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index?: string;
  kicker: string;
  title: string;
  deck?: string;
}

/** Cabeçalho editorial full-width: numeração + kicker + título grande à esquerda, deck à direita. */
export function SectionHeading({ index, kicker, title, deck }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-8">
        <Reveal>
          <div className="flex items-center gap-4">
            {index && (
              <span className="text-sm font-semibold tabular-nums text-purple/70">{index}</span>
            )}
            <span className="kicker">{kicker}</span>
            <span className="hidden h-px flex-1 bg-line sm:block" />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">
            {title}
          </h2>
        </Reveal>
      </div>
      {deck && (
        <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
          <p className="text-lg leading-relaxed text-muted">{deck}</p>
        </Reveal>
      )}
    </div>
  );
}

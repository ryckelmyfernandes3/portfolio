import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  deck?: string;
  center?: boolean;
}

export function SectionHeading({ kicker, title, deck, center }: SectionHeadingProps) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-readable"}>
      <Reveal>
        <span className="kicker">{kicker}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-[2.6rem]">
          {title}
        </h2>
      </Reveal>
      {deck && (
        <Reveal delay={0.1}>
          <p className={`mt-4 text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""}`}>
            {deck}
          </p>
        </Reveal>
      )}
    </div>
  );
}

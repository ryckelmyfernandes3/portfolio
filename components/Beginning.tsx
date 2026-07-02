import { Reveal } from "./Reveal";

export function Beginning() {
  return (
    <section id="comeco" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <div className="max-w-3xl">
        <Reveal>
          <span className="kicker">Ainda estou no começo</span>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Nada disso veio pronto. Construí cada projeto conciliando trabalho,
            estudos, a faculdade de Engenharia de Produção e os projetos pessoais —
            quase sempre nas horas que sobravam. Sei que estou no início, e é
            exatamente isso que me move a continuar aprendendo.
          </p>
        </Reveal>
      </div>

      {/* fecho em escala de pôster */}
      <Reveal delay={0.12}>
        <p className="mt-16 max-w-6xl text-balance text-[clamp(2.2rem,4.8vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
          Nunca quis apenas criar sistemas.{" "}
          <span className="grad-purple">Sempre quis resolver problemas.</span>
        </p>
      </Reveal>
    </section>
  );
}

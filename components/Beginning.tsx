import { Reveal } from "./Reveal";
import { closing } from "@/lib/data";

export function Beginning() {
  return (
    <section id="comeco" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-readable text-center">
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
        <Reveal delay={0.12}>
          <p className="mt-12 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            Nunca quis apenas criar sistemas.{" "}
            <span className="text-purple">Sempre quis resolver problemas.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  { t: "Pessoas", d: "Liderar equipes e entender quem opera no dia a dia." },
  { t: "Processos", d: "Enxergar a operação como um sistema completo." },
  { t: "Tecnologia", d: "Usar a ferramenta certa para resolver, não para impressionar." },
  { t: "Negócios", d: "Ligar cada decisão ao resultado financeiro." },
];

export function EngenhariaProducao() {
  return (
    <section id="engenharia" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="07"
        kicker="Engenharia de Produção"
        title="A formação que junta tudo"
        deck="Eu procurava uma graduação que reunisse gestão, negócios, processos e tecnologia. A Engenharia de Produção é a extensão natural da minha trajetória — onde a experiência de quem viveu a operação encontra o pensamento analítico."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.06}>
            <div className="card h-full p-6 transition-colors hover:border-purple/40">
              <p className="text-lg font-semibold tracking-tight text-purple-hover">{p.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

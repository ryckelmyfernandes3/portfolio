import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { profile } from "@/lib/data";

const channels = [
  { label: "LinkedIn", value: "in/ryckelmy-fernandes", href: profile.linkedin, external: true },
  { label: "GitHub", value: "@ryckelmyfernandes3", href: profile.github, external: true },
  { label: "E-mail", value: profile.email, href: `mailto:${profile.email}`, external: false },
];

export function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Contato"
        title="Vamos trocar uma ideia?"
        deck="Operação, dados ou prevenção de perdas — se o assunto é resolver problema, me chama."
      />

      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.06}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="card group flex items-center justify-between gap-4 p-5 transition-colors hover:border-purple/50"
            >
              <span>
                <span className="kicker text-muted">{c.label}</span>
                <span className="mt-1 block text-sm font-medium text-fg transition-colors group-hover:text-purple-hover">
                  {c.value}
                </span>
              </span>
              <span className="text-muted transition group-hover:text-purple-hover">→</span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <a
          href={profile.resumeUrl}
          download
          className="mt-8 inline-block rounded-xl border border-line px-5 py-3 text-sm font-semibold text-fg transition hover:border-purple hover:text-purple-hover"
        >
          Baixar currículo (PDF)
        </a>
      </Reveal>
    </section>
  );
}

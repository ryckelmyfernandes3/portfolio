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
    <section id="contato" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-36">
      <SectionHeading
        index="09"
        kicker="Contato"
        title="Vamos trocar uma ideia?"
        deck="Operação, dados ou prevenção de perdas — se o assunto é resolver problema, me chama."
      />

      {/* canais como linhas editoriais full-width */}
      <div className="mt-16">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid grid-cols-[110px_1fr_auto] items-baseline gap-4 border-t border-line py-7 transition-colors hover:border-purple/40 sm:grid-cols-[200px_1fr_auto]"
            >
              <span className="kicker text-muted">{c.label}</span>
              <span className="truncate text-xl font-medium text-fg transition-colors group-hover:text-purple-hover sm:text-2xl">
                {c.value}
              </span>
              <span aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-purple-hover">
                →
              </span>
            </a>
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </div>

      <Reveal delay={0.12}>
        <a
          href={profile.resumeUrl}
          download
          className="mt-10 inline-block rounded-xl border border-line px-6 py-3.5 text-sm font-semibold text-fg transition hover:border-purple hover:text-purple-hover"
        >
          Baixar currículo (PDF)
        </a>
      </Reveal>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { projects, type Project } from "@/lib/data";

function StatusPill({ status }: { status: Project["status"] }) {
  const map: Record<Project["status"], string> = {
    Ativo: "border-purple/40 bg-purple/15 text-purple-hover",
    Demonstração: "border-line bg-white/5 text-fg",
    "Em desenvolvimento": "border-line bg-white/5 text-muted",
    Planejado: "border-line bg-white/5 text-muted",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${map[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "Ativo" ? "bg-purple" : "bg-muted"}`} />
      {status}
    </span>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="kicker text-muted">{label}</p>
      <p className="mt-1.5 leading-relaxed text-fg/90">{children}</p>
    </div>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  const featured = p.featured;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`card p-7 sm:p-9 ${featured ? "glow-purple border-purple/40" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
          <p className="mt-1 text-sm text-purple-hover">{p.kind}</p>
        </div>
        <StatusPill status={p.status} />
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-3">
        <Field label="Problema">{p.problema}</Field>
        <Field label="Solução">{p.solucao}</Field>
        <Field label="Impacto">{p.impacto}</Field>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-muted">
              {t}
            </span>
          ))}
        </div>
        {p.demoUrl && (
          <a
            href={p.demoUrl}
            target={p.demoUrl.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              featured
                ? "bg-purple text-white hover:bg-purple-hover"
                : "border border-line text-fg hover:border-purple hover:text-purple-hover"
            }`}
          >
            Ver demonstração →
          </a>
        )}
      </div>
    </motion.article>
  );
}

function CompactCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="card flex flex-col p-6 transition-colors hover:border-purple/40"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
        <StatusPill status={p.status} />
      </div>
      <p className="mt-1 text-sm text-purple-hover">{p.kind}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{p.solucao}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.id === "orion" || p.id === "sapp");
  const rest = projects.filter((p) => p.id !== "orion" && p.id !== "sapp");

  return (
    <section id="projetos" className="mx-auto max-w-content scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="05"
        kicker="Projetos"
        title="Soluções para problemas reais"
        deck="Não são só sistemas. Cada um nasceu de um problema que eu vivi na operação."
      />

      <div className="mt-14 space-y-6">
        {featured.map((p) => (
          <FeaturedCard key={p.id} p={p} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {rest.map((p, i) => (
          <CompactCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

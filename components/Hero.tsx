"use client";

import { motion } from "framer-motion";
import { hero, profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto flex w-full max-w-content flex-1 flex-col justify-center px-5 pt-28 sm:px-8"
      >
        <motion.p variants={item} className="kicker">
          {profile.role}
        </motion.p>

        {/* manchete-pôster: ocupa a tela de ponta a ponta */}
        <motion.h1
          variants={item}
          className="mt-8 max-w-none text-balance text-[clamp(2.6rem,6.4vw,6.6rem)] font-semibold leading-[1.02] tracking-[-0.02em]"
        >
          Enquanto muitos viam apenas planilhas, eu comecei a enxergar{" "}
          <span className="grad-purple">oportunidades</span>.
        </motion.h1>

        {/* faixa inferior: subtítulo à esquerda, ações à direita */}
        <motion.div
          variants={item}
          className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,1.4fr)_auto] lg:items-center lg:gap-16"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#historia"
              className="rounded-xl bg-purple px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_-10px_rgba(139,92,246,0.65)] transition hover:bg-purple-hover hover:shadow-[0_12px_40px_-10px_rgba(167,139,250,0.75)]"
            >
              Conhecer minha história
            </a>
            <a
              href="#projetos"
              className="rounded-xl border border-line px-6 py-3.5 text-sm font-semibold text-fg transition hover:border-purple hover:text-purple-hover"
            >
              Explorar projetos
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* rodapé do pôster */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mx-auto w-full max-w-content px-5 pb-8 sm:px-8"
      >
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          <span>{profile.location}</span>
          <a href="#historia" className="transition hover:text-purple-hover">
            Role para explorar ↓
          </a>
        </div>
      </motion.div>
    </section>
  );
}

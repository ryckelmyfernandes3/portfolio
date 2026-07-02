"use client";

import { motion } from "framer-motion";
import { hero, profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-content px-5 pb-20 pt-40 sm:px-8 sm:pt-48">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.p variants={item} className="kicker">
            {profile.role}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-[3.4rem]"
          >
            Enquanto muitos viam apenas planilhas, eu comecei a enxergar{" "}
            <span className="grad-purple">oportunidades</span>.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

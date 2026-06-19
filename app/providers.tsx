"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  // Site editorial: tema claro fixo (sem alternância dark/light).
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

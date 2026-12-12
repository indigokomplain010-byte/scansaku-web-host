"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0.96, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 26,
        delay,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

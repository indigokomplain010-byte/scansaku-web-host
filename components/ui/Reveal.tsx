"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

type RevealVariant = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amount?: number;
  variant?: RevealVariant;
}

const INITIAL_OFFSETS: Record<
  RevealVariant,
  { opacity: number; x?: number; y?: number; scale?: number }
> = {
  fadeUp: { opacity: 0.18, y: 22 },
  fadeLeft: { opacity: 0.18, x: -22 },
  fadeRight: { opacity: 0.18, x: 22 },
  scaleIn: { opacity: 0.18, y: 16, scale: 0.96 },
};

const VISIBLE_STATE = { opacity: 1, x: 0, y: 0, scale: 1 };

export function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.55,
  amount = 0.06,
  variant = "fadeUp",
}: RevealProps) {
  return (
    <m.div
      initial={INITIAL_OFFSETS[variant]}
      whileInView={VISIBLE_STATE}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

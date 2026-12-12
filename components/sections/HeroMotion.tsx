"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

export function HeroTextColumn({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0.98, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="lg:col-span-7 lg:pt-2"
    >
      {children}
    </m.div>
  );
}

export function HeroPhoneFrame({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0.98, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 26,
      }}
      className="flex justify-center lg:col-span-5 lg:justify-end"
    >
      {children}
    </m.div>
  );
}

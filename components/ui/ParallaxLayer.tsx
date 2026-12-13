"use client";

import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useRef, type ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

// Pembungkus parallax vertikal ringan berbasis progres scroll GPU-only
export function ParallaxLayer({
  children,
  offset = 18,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const travel = reducedMotion ? 0 : offset;
  const y = useTransform(scrollYProgress, [0, 1], [travel, -travel]);

  return (
    <div ref={ref} className={className}>
      <m.div style={{ y }} className="flex w-full">
        {children}
      </m.div>
    </div>
  );
}

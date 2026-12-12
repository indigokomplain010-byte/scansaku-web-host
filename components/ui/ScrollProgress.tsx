"use client";

import { useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { useRouteLoading } from "@/components/providers/RouteLoadingProvider";

// Bilah progres scroll di bagian paling atas layar
export function ScrollProgress() {
  const { isRouteLoading } = useRouteLoading();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (isRouteLoading) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-brand"
    />
  );
}

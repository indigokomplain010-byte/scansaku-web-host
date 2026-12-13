"use client";

import { useMotionValue, useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useRouteLoading } from "@/components/providers/RouteLoadingProvider";

function ScrollProgressBar() {
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const scaleX = useSpring(progress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const computeProgress = (currentY: number) => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 1) {
        return 0;
      }
      return Math.min(1, Math.max(0, currentY / maxScroll));
    };

    // Reset langsung saat halaman baru tampil agar tidak membawa posisi scroll lama
    const initialProgress = computeProgress(window.scrollY);
    progress.jump(initialProgress);
    scaleX.jump(initialProgress);

    const unsubscribe = scrollY.on("change", (latestY) => {
      progress.set(computeProgress(latestY));
    });

    const resizeObserver = new ResizeObserver(() => {
      progress.set(computeProgress(window.scrollY));
    });
    resizeObserver.observe(document.documentElement);

    return () => {
      unsubscribe();
      resizeObserver.disconnect();
    };
  }, [progress, scaleX, scrollY]);

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-brand"
    />
  );
}

// Bilah progres scroll di bagian paling atas layar
export function ScrollProgress() {
  const { isRouteLoading } = useRouteLoading();
  const pathname = usePathname();

  if (isRouteLoading) {
    return null;
  }

  return <ScrollProgressBar key={pathname} />;
}

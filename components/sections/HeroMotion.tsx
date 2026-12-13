"use client";

import {
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function HeroStickyRunway({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [runwayMinHeight, setRunwayMinHeight] = useState<string>(
    "calc(100dvh + 480px)"
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || reducedMotion) return;

    const updateHeight = () => {
      // Pastikan jarak sticky selalu minimal 480px di atas tinggi section asli (Mobile, Tablet, & Desktop)
      const neededHeight = Math.ceil(sectionEl.offsetHeight + 480);
      setRunwayMinHeight(`${neededHeight}px`);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(sectionEl);
    window.addEventListener("resize", updateHeight, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [reducedMotion]);

  return (
    <div
      style={reducedMotion ? undefined : { minHeight: runwayMinHeight }}
      className="relative border-b border-border bg-surface"
    >
      <section
        ref={sectionRef}
        className="sticky top-16 overflow-x-clip py-12 sm:py-16 lg:py-24"
      >
        {children}
      </section>
    </div>
  );
}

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

// Teks judul di samping logo memudar lebih dulu saat mulai di-scroll
export function HeroLogoTitle({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 70], [1, reducedMotion ? 1 : 0]);
  const x = useTransform(scrollY, [0, 70], [0, reducedMotion ? 0 : -8]);

  return <m.div style={{ opacity, x }}>{children}</m.div>;
}

// Urutan animasi logo saat scroll: bergerak ke tengah layar, zoom memenuhi layar, lalu menghilang
export function HeroLogoZoom({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Render dasar 560x560 pada skala 0.1 (tampak 56x56) agar tekstur GPU tetap tajam saat zoom in pertama kali
  const BASE_SCALE = 0.1;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(BASE_SCALE);
  const opacity = useMotionValue(1);

  const updateLogoTransform = (latestScroll: number) => {
    if (reducedMotion || !wrapperRef.current) {
      x.set(0);
      y.set(0);
      scale.set(BASE_SCALE);
      opacity.set(1);
      return;
    }

    const rect = wrapperRef.current.getBoundingClientRect();
    const targetX = window.innerWidth / 2 - (rect.left + rect.width / 2);
    const targetY = window.innerHeight / 2 - (rect.top + rect.height / 2);

    // Fase 1 (60-190px): bergerak ke tengah layar
    const moveRaw = Math.max(0, Math.min(1, (latestScroll - 60) / 130));
    const moveEase = 1 - Math.pow(1 - moveRaw, 3);

    // Fase 2 (180-360px): zoom memenuhi layar (0.1 -> 2.8, setara 56px -> 1568px)
    const zoomRaw = Math.max(0, Math.min(1, (latestScroll - 180) / 180));
    const zoomEase = zoomRaw * zoomRaw;

    // Fase 3 (340-450px): menghilang setelah memenuhi layar
    const fadeRaw = Math.max(0, Math.min(1, (latestScroll - 340) / 110));

    x.set(targetX * moveEase);
    y.set(targetY * moveEase);
    scale.set(BASE_SCALE + 2.7 * zoomEase);
    opacity.set(1 - fadeRaw);
  };

  useMotionValueEvent(scrollY, "change", updateLogoTransform);

  useEffect(() => {
    updateLogoTransform(window.scrollY);
    const onResize = () => updateLogoTransform(window.scrollY);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  });

  return (
    <div ref={wrapperRef} className="relative z-30 h-14 w-14 shrink-0">
      <m.div
        style={{ x, y, scale, opacity, transformOrigin: "center center" }}
        className="pointer-events-none absolute -top-63 -left-63 h-140 w-140 will-change-transform"
      >
        {children}
      </m.div>
    </div>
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

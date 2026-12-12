"use client";

import { useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useState, type ReactNode } from "react";
import { useRouteLoading } from "@/components/providers/RouteLoadingProvider";
import { LoadingState } from "@/components/ui/LoadingState";

// Penanda sesi klien agar loading pindah halaman tidak muncul saat load awal (sudah ditangani SplashPreloader)
let hasNavigatedOnce = false;

export default function LocaleTemplate({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(() => hasNavigatedOnce);
  const { setIsRouteLoading } = useRouteLoading();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Pastikan setiap perpindahan halaman tanpa hash langsung berada di paling atas
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    if (!hasNavigatedOnce) {
      hasNavigatedOnce = true;
      return;
    }

    setIsRouteLoading(true);
    const duration = reducedMotion ? 100 : 400;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
      setIsRouteLoading(false);
    }, duration);

    return () => {
      window.clearTimeout(timer);
      setIsRouteLoading(false);
    };
  }, [reducedMotion, setIsRouteLoading]);

  if (isLoading) {
    return (
      <div key="route-loading">
        <LoadingState />
      </div>
    );
  }

  return (
    <m.div
      key="route-content"
      initial={{ opacity: 0.96, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

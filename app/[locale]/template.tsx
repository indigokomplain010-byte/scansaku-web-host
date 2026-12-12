"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { LoadingState } from "@/components/ui/LoadingState";

// Penanda sesi klien agar loading pindah halaman tidak muncul saat load awal (sudah ditangani SplashPreloader)
let hasNavigatedOnce = false;

export default function LocaleTemplate({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(() => hasNavigatedOnce);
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

    const duration = reducedMotion ? 150 : 500;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="route-loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <LoadingState />
        </motion.div>
      ) : (
        <motion.div
          key="route-content"
          initial={{ opacity: 0.96, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

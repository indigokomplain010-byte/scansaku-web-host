"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";

export function SplashPreloader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = reducedMotion ? 150 : 900;
    const hideTimer = window.setTimeout(() => setVisible(false), duration);

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-elevated p-3.5">
              <Image
                src={OFFICIAL_SITE_CONFIG.iconPath}
                alt={OFFICIAL_SITE_CONFIG.appName}
                width={60}
                height={60}
                className="h-15 w-15 rounded-xl"
                priority
              />
              {/* Garis pemindai biru berulang saat preloader aktif */}
              <motion.span
                initial={{ y: -8 }}
                animate={{ y: 76 }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand"
              />
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-foreground">
                {OFFICIAL_SITE_CONFIG.appName}
              </span>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-surface">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    duration: 1.0,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-1/2 rounded-full bg-brand"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

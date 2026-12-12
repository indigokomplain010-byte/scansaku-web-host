"use client";

import { AnimatePresence, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import { useEffect, useState } from "react";
import { OFFICIAL_SITE_CONFIG } from "@/lib/content/site-config";

export function SplashPreloader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = reducedMotion ? 80 : 400;
    const hideTimer = window.setTimeout(() => setVisible(false), duration);

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-4"
        >
          <m.div
            initial={{ opacity: 1, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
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
              {/* Garis pemindai biru berulang saat preloader aktif (CSS compositor) */}
              <span className="animate-scan-vertical pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand" />
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-foreground">
                {OFFICIAL_SITE_CONFIG.appName}
              </span>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-surface">
                <div className="animate-scan-progress h-full w-1/2 rounded-full bg-brand" />
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}

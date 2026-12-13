"use client";

import { AnimatePresence, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowUpIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouteLoading } from "@/components/providers/RouteLoadingProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/content/types";

interface BackToTopButtonProps {
  locale: Locale;
}

const SCROLL_THRESHOLD_PX = 400;

export function BackToTopButton({ locale }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const { isRouteLoading } = useRouteLoading();
  const { scrollToTop } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const label = locale === "id" ? "Kembali ke atas" : "Back to top";
  const shouldShow = visible && !isRouteLoading;

  const handleClick = () => {
    scrollToTop(Boolean(reducedMotion));
  };

  return (
    <AnimatePresence>
      {shouldShow ? (
        <m.div
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6"
        >
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            onClick={handleClick}
            aria-label={label}
            title={label}
            className="size-11 rounded-full border-border bg-surface-elevated/95 shadow-md backdrop-blur-sm hover:border-brand/50"
          >
            <ArrowUpIcon aria-hidden="true" />
          </Button>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}

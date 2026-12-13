"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useRouteLoading } from "@/components/providers/RouteLoadingProvider";

interface ScrollToTargetOptions {
  immediate?: boolean;
  offset?: number;
}

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  scrollToTarget: (
    target: HTMLElement | string | number,
    options?: ScrollToTargetOptions
  ) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(
  null
);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { isRouteLoading } = useRouteLoading();

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroyLenis = () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const syncLenisState = () => {
      const shouldEnable = pointerQuery.matches && !reducedQuery.matches;
      if (!shouldEnable) {
        destroyLenis();
        return;
      }

      if (!lenisRef.current) {
        lenisRef.current = new Lenis({
          lerp: 0.085,
          wheelMultiplier: 0.9,
          smoothWheel: true,
          autoRaf: true,
          // Jangan bajak scroll di dalam dialog modal atau textarea
          prevent: (node) =>
            Boolean(
              node.closest(
                '[data-slot="dialog-content"], [role="dialog"], textarea, [data-lenis-prevent]'
              )
            ),
        });
      }
    };

    syncLenisState();
    pointerQuery.addEventListener("change", syncLenisState);
    reducedQuery.addEventListener("change", syncLenisState);

    return () => {
      pointerQuery.removeEventListener("change", syncLenisState);
      reducedQuery.removeEventListener("change", syncLenisState);
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    const syncLock = () => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      const modalLocked = document.body.hasAttribute("data-scroll-locked");
      if (isRouteLoading || modalLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncLock();
    const observer = new MutationObserver(syncLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    return () => observer.disconnect();
  }, [isRouteLoading]);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate });
      return;
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: immediate ? "instant" : "smooth",
    });
  }, []);

  const scrollToTarget = useCallback(
    (
      target: HTMLElement | string | number,
      options?: ScrollToTargetOptions
    ) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          immediate: options?.immediate,
          offset: options?.offset,
        });
        return;
      }

      const behavior = options?.immediate ? "instant" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target, left: 0, behavior });
        return;
      }

      const element =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      element?.scrollIntoView({ behavior, block: "center" });
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToTarget }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error("useSmoothScroll must be used within SmoothScrollProvider");
  }
  return context;
}

"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ScreenshotAsset } from "@/lib/content/types";

interface ScreenshotGalleryProps {
  screenshots: ScreenshotAsset[];
  repoUrl: string;
  emptyMessage: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

export function ScreenshotGallery({
  screenshots,
  repoUrl,
  emptyMessage,
  closeLabel,
  prevLabel,
  nextLabel,
}: ScreenshotGalleryProps) {
  const ordered = [...screenshots].sort((a, b) => a.order - b.order);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    // Kembalikan fokus ke tombol thumbnail pemicu setelah dialog ditutup
    const trigger = triggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + ordered.length) % ordered.length
    );
  }, [ordered.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % ordered.length
    );
  }, [ordered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        handlePrev();
        return;
      }
      if (event.key === "ArrowRight") {
        handleNext();
        return;
      }
      // Jaga fokus keyboard tetap berada di dalam kontrol modal (focus trap)
      if (event.key === "Tab") {
        const first = closeButtonRef.current;
        const last = nextButtonRef.current;
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  if (ordered.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="text-sm leading-relaxed text-muted">{emptyMessage}</p>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline"
        >
          {repoUrl}
        </a>
      </div>
    );
  }

  const activeShot = activeIndex !== null ? ordered[activeIndex] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((shot, idx) => (
          <m.figure
            key={shot.id}
            id={shot.id}
            initial={{ opacity: 0.96, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 26,
              delay: Math.min((idx % 3) * 0.06, 0.18),
            }}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-colors hover:border-brand/40"
          >
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={shot.title}
              className="group relative flex cursor-pointer justify-center bg-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="h-auto w-full max-w-[220px] rounded-xl border border-border transition-transform duration-200 group-hover:scale-[1.02]"
                priority={idx < 3}
                sizes="220px"
              />
            </button>
            <figcaption className="flex-1 p-5">
              <h2 className="text-base font-semibold text-foreground">
                {shot.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {shot.description}
              </p>
            </figcaption>
          </m.figure>
        ))}
      </div>

      <AnimatePresence>
        {activeShot ? (
          <dialog
            open
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 m-0 flex h-full w-full max-w-none items-center justify-center bg-transparent p-3 sm:p-4"
          >
            <m.button
              type="button"
              tabIndex={-1}
              aria-label={closeLabel}
              onClick={handleClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/80"
            />
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col items-center rounded-2xl border border-border bg-surface-elevated p-3.5 sm:p-6"
            >
              <div className="flex w-full items-center justify-between gap-3 pb-2.5">
                <h3
                  id="lightbox-title"
                  className="truncate text-sm font-semibold text-foreground sm:text-base"
                >
                  {activeShot.title}
                </h3>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label={closeLabel}
                  className="min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {closeLabel}
                </button>
              </div>

              <m.div
                key={activeShot.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) handleNext();
                  if (info.offset.x > 60) handlePrev();
                }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18 }}
                className="flex w-full cursor-grab justify-center py-1 active:cursor-grabbing"
              >
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={activeShot.width}
                  height={activeShot.height}
                  className="pointer-events-none h-auto max-h-[48vh] w-auto rounded-xl border border-border object-contain sm:max-h-[58vh]"
                  sizes="360px"
                />
              </m.div>

              <p className="mt-2.5 text-center text-xs leading-relaxed text-muted sm:text-sm">
                {activeShot.description}
              </p>

              <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-border pt-3">
                <m.button
                  type="button"
                  onClick={handlePrev}
                  aria-label={prevLabel}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[40px] min-w-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </m.button>
                <span className="whitespace-nowrap text-xs font-medium tabular-nums text-muted">
                  {(activeIndex ?? 0) + 1} / {ordered.length}
                </span>
                <m.button
                  ref={nextButtonRef}
                  type="button"
                  onClick={handleNext}
                  aria-label={nextLabel}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[40px] min-w-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </m.button>
              </div>
            </m.div>
          </dialog>
        ) : null}
      </AnimatePresence>
    </>
  );
}

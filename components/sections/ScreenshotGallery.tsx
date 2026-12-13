"use client";

import * as m from "framer-motion/m";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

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
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: Math.min((idx % 3) * 0.1, 0.25),
            }}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-colors hover:border-brand/40"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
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

      <Dialog
        open={activeShot !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        {activeShot ? (
          <DialogContent
            showCloseButton={false}
            className="flex max-h-[92vh] w-full max-w-[calc(100%-1.5rem)] flex-col gap-3 rounded-2xl border border-border bg-surface-elevated p-4 sm:max-w-lg sm:p-6"
          >
            <DialogHeader className="flex-row items-center justify-between gap-3 space-y-0 text-left">
              <DialogTitle className="min-w-0 flex-1 text-sm font-semibold text-foreground sm:text-base">
                {activeShot.title}
              </DialogTitle>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => setActiveIndex(null)}
                aria-label={closeLabel}
                title={closeLabel}
                className="shrink-0"
              >
                <XIcon />
              </Button>
            </DialogHeader>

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

            <DialogDescription className="text-center text-xs leading-relaxed text-muted sm:text-sm">
              {activeShot.description}
            </DialogDescription>

            <div className="flex w-full items-center justify-between gap-2 border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                onClick={handlePrev}
                aria-label={prevLabel}
                className="min-h-[40px] min-w-[44px]"
              >
                <ChevronLeftIcon />
              </Button>
              <span className="whitespace-nowrap text-xs font-medium tabular-nums text-muted">
                {(activeIndex ?? 0) + 1} / {ordered.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                onClick={handleNext}
                aria-label={nextLabel}
                className="min-h-[40px] min-w-[44px]"
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}

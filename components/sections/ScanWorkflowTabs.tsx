"use client";

import {
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  Locale,
  ScanWorkflowStage,
  ScreenshotAsset,
} from "@/lib/content/types";

interface ScanWorkflowTabsProps {
  locale: Locale;
  title: string;
  subtitle: string;
  viewScreenshotLabel: string;
  stages: ScanWorkflowStage[];
  screenshots: ScreenshotAsset[];
}

export function ScanWorkflowTabs({
  locale,
  title,
  subtitle,
  viewScreenshotLabel,
  stages,
  screenshots,
}: ScanWorkflowTabsProps) {
  const [activeId, setActiveId] = useState(stages[0]?.id ?? "capture");
  const manualLockUntilRef = useRef(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Efek parallax halus pada kartu konten alur kerja saat di-scroll
  const cardParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [reducedMotion ? 0 : 10, reducedMotion ? 0 : -10],
  );

  // Ganti tahap alur kerja secara bergantian mengikuti posisi scroll di Mobile, Tablet & Desktop
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (stages.length === 0) return;
    if (Date.now() < manualLockUntilRef.current) return;

    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIndex = Math.min(
      stages.length - 1,
      Math.floor(clamped * stages.length),
    );
    const nextStage = stages[nextIndex];
    if (nextStage && nextStage.id !== activeId) {
      setActiveId(nextStage.id);
    }
  });

  const handleManualTabChange = (nextId: string) => {
    // Beri jeda singkat agar klik tab manual tidak langsung tertimpa scroll
    manualLockUntilRef.current = Date.now() + 900;
    setActiveId(nextId);
  };

  const screenshotMap = new Map(screenshots.map((shot) => [shot.id, shot]));

  if (stages.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader title={title} subtitle={subtitle} />

      <div
        ref={runwayRef}
        style={reducedMotion ? undefined : { minHeight: "220vh" }}
        className="relative mt-8"
      >
        <div className="sticky top-0">
          <Tabs
            value={activeId}
            onValueChange={handleManualTabChange}
            className="gap-2 md:gap-6"
          >
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-0.5 sm:grid-cols-4 sm:gap-1.5 sm:p-1">
              {stages.map((stage) => (
                <TabsTrigger
                  key={stage.id}
                  value={stage.id}
                  className="min-h-8.5 whitespace-normal px-2 py-1 text-center text-[11px] leading-tight sm:min-h-10.5 sm:px-2.5 sm:py-2 sm:text-sm"
                >
                  <span className="font-semibold text-brand-ink">
                    {stage.stepNumber}.
                  </span>
                  <span>{stage.tabLabel}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <m.div style={{ y: cardParallaxY }}>
              <AnimatePresence mode="wait">
                {stages.map((stage) => {
                  if (stage.id !== activeId) return null;
                  const shot = screenshotMap.get(stage.screenshotId);

                  return (
                    <TabsContent
                      key={stage.id}
                      value={stage.id}
                      forceMount
                      className="outline-none"
                    >
                      <m.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          duration: 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="grid gap-2 rounded-2xl border border-border bg-surface-elevated p-3 sm:p-5 md:grid-cols-12 md:items-center md:gap-8 md:p-8"
                      >
                        <div className="min-w-0 md:col-span-7">
                          <span className="inline-flex items-center rounded-md border border-brand/30 bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-ink md:px-2.5 md:py-1 md:text-xs">
                            {locale === "id"
                              ? `Tahap ${stage.stepNumber} dari ${stages.length}`
                              : `Stage ${stage.stepNumber} of ${stages.length}`}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-foreground md:mt-3 md:text-2xl">
                            {stage.title}
                          </h3>
                          <p className="mt-1 text-xs leading-snug text-muted md:mt-2.5 md:text-base md:leading-relaxed">
                            {stage.description}
                          </p>
                          <ul className="mt-4 hidden space-y-2.5 text-sm text-foreground md:block">
                            {stage.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          {shot ? (
                            <div className="mt-1.5 md:mt-6">
                              <Link
                                href={`/${locale}/screenshots#${shot.id}`}
                                className="inline-flex min-h-6 items-center text-xs font-semibold text-brand-ink hover:underline md:min-h-9 md:text-sm"
                              >
                                {viewScreenshotLabel}
                              </Link>
                            </div>
                          ) : null}
                        </div>

                        {shot ? (
                          <div className="flex justify-center md:col-span-5">
                            <Link
                              href={`/${locale}/screenshots#${shot.id}`}
                              aria-label={shot.title}
                              className="group overflow-hidden rounded-xl border border-border bg-surface p-1.5 transition-colors hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:rounded-2xl md:p-3"
                            >
                              <Image
                                src={shot.src}
                                alt={shot.alt}
                                width={shot.width}
                                height={shot.height}
                                sizes="(max-width: 767px) 140px, 220px"
                                className="h-auto w-auto rounded-lg border border-border transition-transform duration-200 group-hover:scale-[1.02] sm:max-h-62.5 md:max-h-none md:w-full md:max-w-55 md:rounded-xl"
                              />
                            </Link>
                          </div>
                        ) : null}
                      </m.div>
                    </TabsContent>
                  );
                })}
              </AnimatePresence>
            </m.div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

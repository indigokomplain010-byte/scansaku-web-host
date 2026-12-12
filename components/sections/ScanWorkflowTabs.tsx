"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
  const screenshotMap = new Map(screenshots.map((shot) => [shot.id, shot]));

  if (stages.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader title={title} subtitle={subtitle} />

      <Tabs
        value={activeId}
        onValueChange={setActiveId}
        className="mt-8 gap-6"
      >
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 sm:grid-cols-4">
          {stages.map((stage) => (
            <TabsTrigger
              key={stage.id}
              value={stage.id}
              className="min-h-[44px] whitespace-normal px-2.5 py-2 text-center text-xs sm:text-sm"
            >
              <span className="font-semibold text-brand-ink">
                {stage.stepNumber}.
              </span>
              <span>{stage.tabLabel}</span>
            </TabsTrigger>
          ))}
        </TabsList>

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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-8 rounded-2xl border border-border bg-surface-elevated p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="min-w-0 lg:col-span-7">
                    <span className="inline-flex items-center rounded-md border border-brand/30 bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-ink">
                      {locale === "id"
                        ? `Tahap ${stage.stepNumber} dari ${stages.length}`
                        : `Stage ${stage.stepNumber} of ${stages.length}`}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {stage.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                      {stage.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {shot ? (
                      <div className="mt-6">
                        <Link
                          href={`/${locale}/screenshots#${shot.id}`}
                          className="inline-flex min-h-[36px] items-center text-sm font-semibold text-brand-ink hover:underline"
                        >
                          {viewScreenshotLabel}
                        </Link>
                      </div>
                    ) : null}
                  </div>

                  {shot ? (
                    <div className="flex justify-center lg:col-span-5">
                      <Link
                        href={`/${locale}/screenshots#${shot.id}`}
                        aria-label={shot.title}
                        className="group overflow-hidden rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          sizes="220px"
                          className="h-auto w-full max-w-[220px] rounded-xl border border-border transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </Link>
                    </div>
                  ) : null}
                </m.div>
              </TabsContent>
            );
          })}
        </AnimatePresence>
      </Tabs>
    </section>
  );
}

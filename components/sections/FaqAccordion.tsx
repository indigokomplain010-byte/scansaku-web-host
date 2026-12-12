"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import type { FaqCategory, FaqItem } from "@/lib/content/types";

interface FaqAccordionProps {
  faqs: FaqItem[];
  categoryLabels?: Record<FaqCategory, string>;
}

export function FaqAccordion({ faqs, categoryLabels }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="overflow-hidden rounded-xl border border-border bg-surface-elevated"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-surface sm:text-base focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
              >
                <span>
                  {categoryLabels ? (
                    <span className="mr-2 inline-block rounded bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-ink">
                      {categoryLabels[faq.category]}
                    </span>
                  ) : null}
                  {faq.question}
                </span>
                <m.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-block shrink-0 text-lg text-muted"
                >
                  +
                </m.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  id={`faq-panel-${faq.id}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

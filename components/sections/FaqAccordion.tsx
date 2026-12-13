"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { FaqCategory, FaqItem } from "@/lib/content/types";

interface FaqAccordionProps {
  faqs: FaqItem[];
  categoryLabels?: Record<FaqCategory, string>;
}

export function FaqAccordion({ faqs, categoryLabels }: FaqAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={faqs[0]?.id}
      className="gap-3"
    >
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id}
          className="overflow-hidden rounded-xl border border-border bg-surface-elevated not-last:border-b"
        >
          <AccordionTrigger className="px-5 py-4 text-sm font-semibold text-foreground hover:bg-surface sm:text-base">
            <span className="flex flex-wrap items-center gap-2">
              {categoryLabels ? (
                <Badge variant="brand">{categoryLabels[faq.category]}</Badge>
              ) : null}
              <span>{faq.question}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="border-t border-border px-5 pt-4 pb-4 text-sm leading-relaxed text-muted">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

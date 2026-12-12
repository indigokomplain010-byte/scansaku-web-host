import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { FeatureCategory, Locale } from "@/lib/content/types";

interface FeatureHighlightGridProps {
  locale: Locale;
  categories: FeatureCategory[];
  mode: "summary" | "full";
  viewScreenshotLabel?: string;
}

export function FeatureHighlightGrid({
  locale,
  categories,
  mode,
  viewScreenshotLabel,
}: FeatureHighlightGridProps) {
  if (mode === "summary") {
    const [flagship, ...supporting] = categories;

    return (
      <div className="space-y-8">
        {flagship ? (
          <article className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <h3 className="text-xl font-semibold text-foreground">
                  {flagship.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {flagship.summary}
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
                {flagship.items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.benefit}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ) : null}

        <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-3">
          {supporting.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.1}>
              <article>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {category.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-foreground">
                  {category.items.map((item) => (
                    <li key={item.id} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border border-t border-border">
      {categories.map((category, idx) => (
        <Reveal key={category.id} delay={Math.min(idx * 0.08, 0.24)}>
          <section
            aria-labelledby={`cat-${category.id}`}
            className="py-10"
          >
          <div className="max-w-2xl">
            <h2
              id={`cat-${category.id}`}
              className="text-xl font-bold text-foreground sm:text-2xl"
            >
              {category.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {category.summary}
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {category.items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-surface-elevated p-5 transition-colors hover:border-brand/40"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.benefit}
                </p>
                {item.screenshotId && viewScreenshotLabel ? (
                  <Link
                    href={`/${locale}/screenshots#${item.screenshotId}`}
                    className="mt-3 inline-block text-xs font-semibold text-brand-ink hover:underline"
                  >
                    {viewScreenshotLabel}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>
        </Reveal>
      ))}
    </div>
  );
}

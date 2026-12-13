import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import type { ReleaseNote } from "@/lib/content/types";

interface ReleaseTimelineProps {
  releases: ReleaseNote[];
  releasesUrl: string;
  emptyMessage: string;
  viewReleaseLabel: string;
  addedLabel: string;
  fixedLabel: string;
  improvedLabel: string;
}

export function ReleaseTimeline({
  releases,
  releasesUrl,
  emptyMessage,
  viewReleaseLabel,
  addedLabel,
  fixedLabel,
  improvedLabel,
}: ReleaseTimelineProps) {
  if (releases.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface-elevated p-8">
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          {emptyMessage}
        </p>
        <div className="mt-5">
          <OfficialCtaButton href={releasesUrl} external variant="primary">
            {viewReleaseLabel}
          </OfficialCtaButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {releases.map((release) => (
        <article
          key={release.version}
          className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-foreground">
              {release.version}
            </h2>
            <time
              dateTime={release.releaseDate}
              className="text-xs font-medium text-muted"
            >
              {release.releaseDate}
            </time>
          </div>
          {release.summary ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {release.summary}
            </p>
          ) : null}

          {[
            { label: addedLabel, items: release.added },
            { label: fixedLabel, items: release.fixed },
            { label: improvedLabel, items: release.improved },
          ]
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <div key={group.label} className="mt-4">
                <h3 className="text-xs font-semibold text-foreground">
                  {group.label}
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {group.items.map((entry, idx) => (
                    <li key={`${group.label}-${idx}`}>{entry}</li>
                  ))}
                </ul>
              </div>
            ))}

          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs">
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              {viewReleaseLabel}
            </a>
            {release.apkSizeLabel ? (
              <span className="text-muted">{release.apkSizeLabel}</span>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

import type { CSSProperties } from "react";

export function LoadingState() {
  return (
    <output
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-[calc(100dvh-4.5rem)] w-full flex-col items-center justify-center px-4 py-16"
    >
      <div className="relative flex h-44 w-36 flex-col justify-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface-elevated p-5">
        {/* Sudut vektor geometris khas deteksi tepi ScanSaku */}
        <svg
          aria-hidden="true"
          viewBox="0 0 144 176"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-brand"
        >
          <path
            d="M10 22V12a2 2 0 0 1 2-2h10M122 10h10a2 2 0 0 1 2 2v10M10 154v10a2 2 0 0 0 2 2h10M134 154v10a2 2 0 0 1-2 2h-10"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Baris dokumen statis yang sedang dipindai */}
        <span className="h-2 w-16 rounded-full bg-border" />
        <span className="h-2 w-full rounded-full bg-surface" />
        <span className="h-2 w-5/6 rounded-full bg-surface" />
        <span className="h-2 w-4/6 rounded-full bg-surface" />
        <span className="h-2 w-full rounded-full bg-surface" />

        {/* Garis scanner biru bergerak naik-turun di GPU compositor */}
        <div
          style={{ "--scan-travel": "152px" } as CSSProperties}
          className="animate-scan-vertical pointer-events-none absolute inset-x-3 top-0 h-1 rounded-full bg-brand"
        />
      </div>
    </output>
  );
}

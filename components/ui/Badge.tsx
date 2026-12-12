import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "brand" | "android";
}

export function Badge({ children, variant = "neutral" }: BadgeProps) {
  const styles = {
    neutral: "border-border bg-surface text-foreground",
    brand: "border-brand/30 bg-brand-soft text-brand-ink",
    android:
      "border-android-accent/35 bg-android-soft text-android-accent",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${styles}`}
    >
      {children}
    </span>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

interface OfficialCtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
}

export function OfficialCtaButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: OfficialCtaButtonProps) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const variantStyle =
    variant === "primary"
      ? "bg-brand text-white hover:bg-brand-hover"
      : "border border-border bg-surface-elevated text-foreground hover:bg-surface";

  const combined = `${baseStyle} ${variantStyle} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined}>
      {children}
    </Link>
  );
}

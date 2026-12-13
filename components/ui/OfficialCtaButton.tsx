import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
  const buttonVariant = variant === "primary" ? "default" : "outline";

  if (external) {
    return (
      <Button
        asChild
        variant={buttonVariant}
        className={cn("h-auto min-h-11 px-5 py-3", className)}
      >
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant={buttonVariant}
      className={cn("h-auto min-h-11 px-5 py-3", className)}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}

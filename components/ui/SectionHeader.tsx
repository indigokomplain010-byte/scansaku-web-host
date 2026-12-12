interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
}

export function SectionHeader({
  title,
  subtitle,
  as = "h2",
  align = "left",
}: SectionHeaderProps) {
  const Heading = as;
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <Heading
        className={
          as === "h1"
            ? "text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            : "text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        }
      >
        {title}
      </Heading>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

import { Reveal } from "@/components/ui/Reveal";
import type { GuideStep } from "@/lib/content/types";

interface GuideStepsListProps {
  steps: GuideStep[];
}

export function GuideStepsList({ steps }: GuideStepsListProps) {
  const ordered = [...steps].sort((a, b) => a.stepNumber - b.stepNumber);

  return (
    <ol className="space-y-4">
      {ordered.map((step, idx) => (
        <li key={`${step.group}-${step.stepNumber}`}>
          <Reveal
            delay={Math.min(idx * 0.08, 0.32)}
            className="rounded-xl border border-border bg-surface-elevated p-5"
          >
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand text-xs font-bold text-white">
                {step.stepNumber}
              </span>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.instruction}
                </p>
                {step.tip ? (
                  <p className="mt-2.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-foreground">
                    {step.tip}
                  </p>
                ) : null}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

import { BookOpen, Briefcase, Code2, type LucideIcon } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export type WorkflowIcon = "book-open" | "code-2" | "briefcase";

type WorkflowStep = {
  step: string;
  icon: WorkflowIcon;
  title: string;
  description: string;
};

type CorporateWorkflowProps = {
  tag: string;
  title: string;
  steps: WorkflowStep[];
};

const ICON_MAP: Record<WorkflowIcon, LucideIcon> = {
  "book-open": BookOpen,
  "code-2": Code2,
  briefcase: Briefcase,
};

export default function CorporateWorkflow({ tag, title, steps }: CorporateWorkflowProps) {
  return (
    <section
      aria-label={title}
      className="relative bg-transparent py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[40rem]">
          <Reveal as="p" className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-accent">
            {tag}
          </Reveal>
          <Reveal
            as="h2"
            delay={0.05}
            className="mt-3 text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground"
          >
            {title}
          </Reveal>
        </div>

        <div className="relative mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[2.6rem] hidden h-px bg-border md:block"
          />

          {steps.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.step}
                delay={0.08 + index * 0.08}
                className="relative flex flex-col rounded-[var(--radius-card)] border border-border bg-muted p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-accent">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-[family-name:var(--font-heading)] text-[0.875rem] font-semibold tabular-nums tracking-[0.04em] text-muted-foreground">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h3)*0.72)] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

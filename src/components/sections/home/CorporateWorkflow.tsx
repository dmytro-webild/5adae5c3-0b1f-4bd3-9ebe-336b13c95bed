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

const STEP_STYLES = [
  {
    icon: "bg-[linear-gradient(135deg,#2563eb,#0ea5e9)] text-white shadow-[0_0.5rem_1.25rem_-0.5rem_rgba(37,99,235,0.55)]",
    pill: "bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]",
    cardBg: "border-[color-mix(in_srgb,var(--accent)_20%,var(--border))] bg-muted",
  },
  {
    icon: "bg-[linear-gradient(135deg,#4f46e5,#7c3aed)] text-white shadow-[0_0.5rem_1.25rem_-0.5rem_rgba(79,70,229,0.55)]",
    pill: "bg-[color-mix(in_srgb,var(--accent-indigo)_10%,transparent)] text-[var(--accent-indigo)]",
    cardBg: "border-[color-mix(in_srgb,var(--accent-indigo)_20%,var(--border))] bg-muted",
  },
  {
    icon: "bg-[linear-gradient(135deg,#0d9488,#059669)] text-white shadow-[0_0.5rem_1.25rem_-0.5rem_rgba(13,148,136,0.55)]",
    pill: "bg-[color-mix(in_srgb,var(--accent-teal)_10%,transparent)] text-[var(--accent-teal)]",
    cardBg: "border-[color-mix(in_srgb,var(--accent-teal)_20%,var(--border))] bg-muted",
  },
];

export default function CorporateWorkflow({ tag, title, steps }: CorporateWorkflowProps) {
  return (
    <section
      aria-label={title}
      className="relative bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[40rem]">
          <Reveal
            as="p"
            className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent-teal)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent-teal)]"
          >
            {tag}
          </Reveal>
          <Reveal
            as="h2"
            delay={0.05}
            className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground"
          >
            {title}
          </Reveal>
        </div>

        <div className="relative mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[2.65rem] hidden h-[2px] bg-[linear-gradient(90deg,var(--accent),var(--accent-violet),var(--accent-teal))] opacity-35 md:block"
          />

          {steps.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            const style = STEP_STYLES[index % STEP_STYLES.length];
            return (
              <Reveal
                key={item.step}
                delay={0.08 + index * 0.08}
                className={`relative flex flex-col rounded-[var(--radius-card)] border p-6 shadow-[0_1rem_2.25rem_-1.75rem_color-mix(in_srgb,var(--deep)_20%,transparent)] sm:p-7 ${style.cardBg}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className={`flex size-12 items-center justify-center rounded-2xl ${style.icon}`}>
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.85} />
                  </div>
                  <span className={`rounded-full px-3 py-1 font-[family-name:var(--font-heading)] text-[0.75rem] font-semibold tabular-nums tracking-[0.04em] ${style.pill}`}>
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

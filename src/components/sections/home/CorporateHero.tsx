import { CheckCircle2, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";

type Metric = {
  label: string;
  value: string;
  delta?: string;
};

type HeroButton = {
  text: string;
  href: string;
};

type CorporateHeroProps = {
  tag: string;
  title: string;
  description: string;
  primaryButton: HeroButton;
  secondaryButton: HeroButton;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  metrics: Metric[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CorporateHero({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  highlights,
  imageSrc,
  imageAlt,
  metrics,
}: CorporateHeroProps) {
  const reduce = useReducedMotion();

  const enter = (delay: number, y = 18) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <WarpGradientBackground
      palette="glacier"
      variant="swell"
      colors={[
        "oklch(0.75 0.095 250)",
        "oklch(0.84 0.065 220)",
        "oklch(0.80 0.08 238)",
        "oklch(0.95 0.02 238)",
      ]}
      speed={0.55}
      pointerStrength={1.6}
      className="overflow-hidden border-b border-border"
    >
      <section
        aria-label="Hero"
        className="relative bg-transparent pt-[clamp(6.5rem,9vw,8.75rem)] text-foreground"
      >
        {/* Subtle readability veil and architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_62%_at_26%_34%,color-mix(in_srgb,var(--background)_52%,transparent),transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--primary)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--primary)_6%,transparent)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_78%_68%_at_50%_18%,black_30%,transparent_100%)]"
        />

        <div className="relative mx-auto w-[var(--container)] pb-[clamp(3.25rem,6vw,5rem)]">
          <div className="grid grid-cols-1 items-center gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
            <div className="flex flex-col items-start text-left">
              <motion.div
                {...enter(0, 12)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/90 px-3.5 py-1.5 shadow-xs backdrop-blur-sm"
              >
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                <span className="text-[length:var(--text-small)] font-medium leading-none tracking-[0.01em] text-foreground">
                  {tag}
                </span>
              </motion.div>

              <motion.h1
                {...enter(0.08, 20)}
                className="mt-6 max-w-[14ch] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground"
              >
                {title}
              </motion.h1>

              <motion.p
                {...enter(0.16, 18)}
                className="mt-6 max-w-[34rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/80"
              >
                {description}
              </motion.p>

              <motion.div
                {...enter(0.24, 16)}
                className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
              >
                <ButtonExpand
                  href={primaryButton.href}
                  text={primaryButton.text}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <ButtonExpand
                  href={secondaryButton.href}
                  text={secondaryButton.text}
                  variant="secondary"
                  size="lg"
                  className="w-full bg-muted/90 sm:w-auto"
                />
              </motion.div>

              <motion.ul
                {...enter(0.32, 12)}
                className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-primary/12 pt-6"
              >
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-foreground/80"
                  >
                    <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              {...enter(0.18, 24)}
              className="relative"
            >
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-muted/95 p-2.5 shadow-[0_1.5rem_3.5rem_-1.75rem_color-mix(in_srgb,var(--deep)_26%,transparent)] backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3 rounded-t-[calc(var(--radius-image)*0.85)] border-b border-border bg-background/85 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <Code2 aria-hidden="true" className="size-4 text-accent" strokeWidth={1.75} />
                    <span className="text-[length:var(--text-small)] font-medium text-foreground">
                      GrowthMind Workspace
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-0.5 text-[0.75rem] font-medium text-foreground">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    2026 Edition
                  </span>
                </div>

                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-b-[calc(var(--radius-image)*0.85)] bg-deep">
                  <Media
                    src={imageSrc}
                    alt={imageAlt}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="size-full object-cover"
                  />
                </div>

                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-[calc(var(--radius-image)*0.85)] border border-border bg-background px-4 py-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Sparkles aria-hidden="true" className="size-4" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[length:var(--text-small)] font-semibold text-foreground">
                        Career Tools
                      </p>
                      <p className="truncate text-[0.75rem] text-muted-foreground">
                        Resume check & interview prep
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-[calc(var(--radius-image)*0.85)] border border-border bg-background px-4 py-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-foreground">
                      <ShieldCheck aria-hidden="true" className="size-4" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[length:var(--text-small)] font-semibold text-foreground">
                        Structured Practice
                      </p>
                      <p className="truncate text-[0.75rem] text-muted-foreground">
                        Guided daily study paths
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Executive metrics bar */}
        <div className="relative border-t border-border/80 bg-muted/85 backdrop-blur-sm">
          <div className="mx-auto grid w-[var(--container)] grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col gap-1 px-0 py-6 sm:px-8 sm:first:pl-0 sm:last:pr-0 lg:py-7"
              >
                <div className="flex items-baseline gap-2.5">
                  <p className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold leading-none tracking-[-0.03em] text-foreground">
                    {metric.value}
                  </p>
                  {metric.delta && (
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[0.75rem] font-semibold text-accent">
                      {metric.delta}
                    </span>
                  )}
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </WarpGradientBackground>
  );
}

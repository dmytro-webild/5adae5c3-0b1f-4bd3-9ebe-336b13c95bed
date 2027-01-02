import { ArrowRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import SmartLink from "@/components/kit/SmartLink";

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

  const enter = (delay: number, y = 14) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section
      aria-label="Hero"
      className="relative border-b border-border bg-background pt-[clamp(6.75rem,9.5vw,8.5rem)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Clean centered editorial header */}
        <div className="mx-auto flex max-w-[48rem] flex-col items-center text-center">
          <motion.p
            {...enter(0, 10)}
            className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-accent"
          >
            {tag}
          </motion.p>

          <motion.h1
            {...enter(0.06, 14)}
            className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[clamp(2.35rem,4.4vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground"
          >
            {title}
          </motion.h1>

          <motion.p
            {...enter(0.12, 12)}
            className="mt-5 max-w-[36rem] text-pretty text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </motion.p>

          <motion.div
            {...enter(0.18, 12)}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <SmartLink
              href={primaryButton.href}
              className="btn-primary btn-lg w-full justify-center gap-2 sm:w-auto"
            >
              <span>{primaryButton.text}</span>
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </SmartLink>
            <SmartLink
              href={secondaryButton.href}
              className="btn-secondary btn-lg w-full justify-center sm:w-auto"
            >
              {secondaryButton.text}
            </SmartLink>
          </motion.div>

          <motion.ul
            {...enter(0.24, 10)}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
          >
            {highlights.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-muted-foreground"
              >
                <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={2.25} />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Clean full-width framed image — no fake window chrome or truncated sub-cards */}
        <motion.div
          {...enter(0.28, 18)}
          className="mx-auto mt-[clamp(2.5rem,4.5vw,3.5rem)] max-w-[66rem]"
        >
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted shadow-[0_1.75rem_4rem_-2.25rem_color-mix(in_srgb,var(--deep)_22%,transparent)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-deep sm:aspect-[21/10]">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Executive metrics strip */}
      <div className="mt-[clamp(2.5rem,4.5vw,3.5rem)] border-t border-border bg-muted">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-start gap-1 py-6 sm:items-center sm:px-8 sm:text-center lg:py-7"
            >
              <div className="flex items-baseline gap-2.5">
                <p className="font-[family-name:var(--font-heading)] text-[clamp(1.625rem,2.3vw,2.125rem)] font-semibold leading-none tracking-[-0.03em] text-foreground">
                  {metric.value}
                </p>
                {metric.delta && (
                  <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[0.75rem] font-semibold text-accent">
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
  );
}

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import GrainGradientBackground from "@/components/backgrounds/GrainGradientBackground";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Media from "@/components/kit/Media";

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

const METRIC_ACCENTS = [
  "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
  "bg-[color-mix(in_srgb,var(--accent-indigo)_12%,transparent)] text-[var(--accent-indigo)]",
  "bg-[color-mix(in_srgb,var(--accent-teal)_12%,transparent)] text-[var(--accent-teal)]",
];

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
      className="relative isolate overflow-hidden border-b border-border pt-[clamp(6.75rem,9.5vw,8.5rem)] text-white"
    >
      {/* Rich moving WebGL gradient with film grain behind hero */}
      <GrainGradientBackground
        className="absolute inset-0"
        light="#1e3a8a"
        soft="#2563eb"
        rich="#6d28d9"
        deep="#0b1120"
        speed={1}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_78%_62%_at_50%_26%,rgba(11,17,32,0.44),rgba(11,17,32,0.14)_68%,transparent_100%)]"
      />

      <div className="mx-auto w-[var(--container)]">
        {/* Clean centered editorial header */}
        <div className="mx-auto flex max-w-[48rem] flex-col items-center text-center">
          <motion.p
            {...enter(0, 10)}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-sky-100 backdrop-blur-sm"
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-cyan-300" />
            {tag}
          </motion.p>

          <motion.h1
            {...enter(0.06, 14)}
            className="mt-5 text-balance font-[family-name:var(--font-heading)] text-[clamp(2.35rem,4.4vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-[0_2px_24px_rgba(11,17,32,0.28)]"
          >
            {title}
          </motion.h1>

          <motion.p
            {...enter(0.12, 12)}
            className="mt-5 max-w-[38rem] text-pretty text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.6] text-white/85"
          >
            {description}
          </motion.p>

          <motion.div
            {...enter(0.18, 12)}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <ButtonExpand
              text={primaryButton.text}
              href={primaryButton.href}
              variant="deep"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[12.5rem]"
            />
            <ButtonExpand
              text={secondaryButton.text}
              href={secondaryButton.href}
              variant="glass"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[13.5rem]"
            />
          </motion.div>

          <motion.ul
            {...enter(0.24, 10)}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
          >
            {highlights.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-white/90"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Clean full-width framed image */}
        <motion.div
          {...enter(0.28, 18)}
          className="mx-auto mt-[clamp(2.5rem,4.5vw,3.5rem)] max-w-[66rem]"
        >
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-white/20 bg-white/10 p-2 shadow-[0_2rem_4.5rem_-1.75rem_rgba(11,17,32,0.65)] backdrop-blur-sm">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-deep sm:aspect-[21/10]">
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
      <div className="mt-[clamp(2.5rem,4.5vw,3.5rem)] border-t border-border bg-muted/95 text-foreground backdrop-blur-md">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="flex flex-col items-start gap-1 py-6 sm:items-center sm:px-8 sm:text-center lg:py-7"
            >
              <div className="flex items-baseline gap-2.5">
                <p className="font-[family-name:var(--font-heading)] text-[clamp(1.625rem,2.3vw,2.125rem)] font-semibold leading-none tracking-[-0.03em] text-foreground">
                  {metric.value}
                </p>
                {metric.delta && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold ${
                      METRIC_ACCENTS[index % METRIC_ACCENTS.length]
                    }`}
                  >
                    {metric.delta}
                  </span>
                )}
              </div>
              <p className="text-[length:var(--text-small)] font-medium text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

type Stat = {
  label: string;
  value: string;
};

type StoryItem = {
  company: string;
  quote: string;
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
  stats?: Stat[];
};

type CorporateTestimonialsProps = {
  tag: string;
  title: string;
  description: string;
  items: StoryItem[];
};

export default function CorporateTestimonials({
  tag,
  title,
  description,
  items,
}: CorporateTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();

  if (items.length === 0) return null;
  const active = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      aria-label={title}
      className="relative bg-background py-[calc(var(--section-space)*0.65)]"
    >
      <div className="relative mx-auto w-[var(--container)] overflow-hidden rounded-[var(--radius-card)] bg-deep px-[clamp(1.5rem,4vw,4rem)] py-[clamp(3.25rem,6vw,5rem)] text-deep-foreground shadow-[0_1.75rem_4rem_-2rem_color-mix(in_srgb,var(--deep)_50%,transparent)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_34%,transparent),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-28 size-[28rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-violet)_30%,transparent),transparent)]"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[38rem]">
            <Reveal
              as="p"
              className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-400/12 px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-cyan-200"
            >
              {tag}
            </Reveal>
            <Reveal
              as="h2"
              delay={0.05}
              className="mt-3 text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.12] tracking-[-0.03em] text-deep-foreground"
            >
              {title}
            </Reveal>
            <Reveal
              as="p"
              delay={0.1}
              className="mt-3 max-w-[32rem] text-pretty text-[length:var(--text-body)] leading-[1.6] text-deep-foreground/75"
            >
              {description}
            </Reveal>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous story"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-deep-foreground/20 bg-deep-foreground/5 text-deep-foreground transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next story"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-deep-foreground/20 bg-deep-foreground/5 text-deep-foreground transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Featured spotlight card */}
        <div className="relative mt-10 overflow-hidden rounded-[var(--radius-image)] border border-deep-foreground/12 bg-deep-foreground/[0.04]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${active.name}-${active.company}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep lg:aspect-auto lg:min-h-[20rem]">
                <Media
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-md bg-deep-foreground/10 px-3 py-1 text-[0.75rem] font-semibold text-deep-foreground">
                      {active.company}
                    </span>
                    <Quote aria-hidden="true" className="size-6 text-accent" strokeWidth={1.75} />
                  </div>

                  <blockquote className="mt-6 text-balance font-[family-name:var(--font-heading)] text-[clamp(1.25rem,2.1vw,1.875rem)] font-medium leading-[1.35] tracking-[-0.02em] text-deep-foreground">
                    “{active.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-deep-foreground/12 pt-6">
                  <div>
                    <p className="text-[length:var(--text-body-lg)] font-semibold text-deep-foreground">
                      {active.name}
                    </p>
                    <p className="text-[length:var(--text-small)] text-deep-foreground/70">
                      {active.role}
                    </p>
                  </div>

                  {active.stats && active.stats.length > 0 && (
                    <div className="flex flex-wrap gap-6">
                      {active.stats.map((stat) => (
                        <div key={stat.label} className="text-left sm:text-right">
                          <p className="font-[family-name:var(--font-heading)] text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-accent-foreground">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-[0.75rem] text-deep-foreground/65">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Selector strip */}
        <div
          role="tablist"
          aria-label="Learner stories"
          className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${item.name}-${item.company}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full min-w-0 cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? "border-accent bg-accent/15 text-deep-foreground"
                    : "border-deep-foreground/12 bg-deep-foreground/[0.03] text-deep-foreground/75 hover:border-deep-foreground/30 hover:bg-deep-foreground/[0.06] hover:text-deep-foreground"
                }`}
              >
                <span className="w-full max-w-full truncate text-[length:var(--text-small)] font-semibold">
                  {item.name}
                </span>
                <span className="mt-0.5 w-full max-w-full truncate text-[0.75rem] opacity-75">
                  {item.role}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

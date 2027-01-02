import { useState } from "react";
import { Briefcase, Code2, Sparkles, Target, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

export type CapabilityIcon = "code-2" | "target" | "briefcase" | "sparkles";

type CapabilityItem = {
  tag: string;
  icon: CapabilityIcon;
  title: string;
  description: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
};

type CorporateCapabilitiesProps = {
  tag: string;
  title: string;
  description: string;
  items: CapabilityItem[];
};

const ICON_MAP: Record<CapabilityIcon, LucideIcon> = {
  "code-2": Code2,
  target: Target,
  briefcase: Briefcase,
  sparkles: Sparkles,
};

const CAP_STYLES: { badge: string; iconActive: string; borderActive: string; tagText: string }[] = [
  {
    badge: "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
    iconActive: "border-[var(--accent)] bg-[var(--accent)] text-white",
    borderActive: "border-[color-mix(in_srgb,var(--accent)_55%,transparent)]",
    tagText: "text-[var(--accent)]",
  },
  {
    badge: "bg-[color-mix(in_srgb,var(--accent-indigo)_12%,transparent)] text-[var(--accent-indigo)]",
    iconActive: "border-[var(--accent-indigo)] bg-[var(--accent-indigo)] text-white",
    borderActive: "border-[color-mix(in_srgb,var(--accent-indigo)_55%,transparent)]",
    tagText: "text-[var(--accent-indigo)]",
  },
  {
    badge: "bg-[color-mix(in_srgb,var(--accent-teal)_12%,transparent)] text-[var(--accent-teal)]",
    iconActive: "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white",
    borderActive: "border-[color-mix(in_srgb,var(--accent-teal)_55%,transparent)]",
    tagText: "text-[var(--accent-teal)]",
  },
  {
    badge: "bg-[color-mix(in_srgb,var(--accent-violet)_12%,transparent)] text-[var(--accent-violet)]",
    iconActive: "border-[var(--accent-violet)] bg-[var(--accent-violet)] text-white",
    borderActive: "border-[color-mix(in_srgb,var(--accent-violet)_55%,transparent)]",
    tagText: "text-[var(--accent-violet)]",
  },
];

export default function CorporateCapabilities({
  tag,
  title,
  description,
  items,
}: CorporateCapabilitiesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = items[activeIndex] ?? items[0];

  if (!active) return null;
  const ActiveIcon = ICON_MAP[active.icon];
  const activeStyle = CAP_STYLES[activeIndex % CAP_STYLES.length];

  return (
    <section
      aria-label={title}
      className="relative border-y border-border bg-[linear-gradient(180deg,color-mix(in_srgb,var(--card)_55%,var(--background)),var(--background))] py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center">
          <Reveal
            as="p"
            className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]"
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
          <Reveal
            as="p"
            delay={0.1}
            className="mx-auto mt-4 max-w-[34rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </Reveal>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch">
          {/* Interactive capability selector list */}
          <div role="tablist" aria-label={title} className="flex flex-col gap-3">
            {items.map((item, index) => {
              const Icon = ICON_MAP[item.icon];
              const isSelected = index === activeIndex;
              const style = CAP_STYLES[index % CAP_STYLES.length];
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full cursor-pointer items-start gap-4 rounded-[var(--radius-image)] border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? `${style.borderActive} bg-muted shadow-[0_1rem_2rem_-1.5rem_color-mix(in_srgb,var(--deep)_22%,transparent)]`
                      : "border-border bg-muted/65 hover:border-foreground/20 hover:bg-muted"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                      isSelected
                        ? style.iconActive
                        : "border-border bg-background text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-4" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[0.75rem] font-semibold uppercase tracking-[0.06em] ${
                          isSelected ? style.tagText : "text-muted-foreground"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-[0.75rem] font-medium tabular-nums ${
                          isSelected ? style.tagText : "text-muted-foreground/70"
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-heading)] text-[1.125rem] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {item.note}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail preview panel */}
          <div className="flex overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted shadow-[0_1.25rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_20%,transparent)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.title}
                role="tabpanel"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-card">
                  <Media
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className={`inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-[0.75rem] font-semibold ${activeStyle.badge}`}>
                    <ActiveIcon aria-hidden="true" className="size-3.5" strokeWidth={2} />
                    <span>{active.tag}</span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-semibold leading-[1.2] tracking-[-0.03em] text-foreground">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-[38rem] pb-8 text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                    {active.description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                    <p className="text-[length:var(--text-small)] font-medium text-foreground">
                      {active.note}
                    </p>
                    <ButtonExpand
                      text={active.ctaLabel}
                      href={active.href}
                      variant="primary"
                      size="md"
                      className="shrink-0"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

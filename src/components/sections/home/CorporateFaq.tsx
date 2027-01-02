import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

type FaqItem = {
  title: string;
  description: string;
};

type HelpCard = {
  label: string;
  title: string;
  description: string;
  cta: { text: string; href: string };
  imageSrc: string;
  imageAlt: string;
};

type CorporateFaqProps = {
  tag: string;
  title: string;
  items: FaqItem[];
  help: HelpCard;
};

export default function CorporateFaq({ tag, title, items, help }: CorporateFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section
      aria-label={title}
      className="relative border-t border-border bg-card/40 py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start lg:gap-12">
          {/* Sticky left header + support card */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <div>
              <Reveal
                as="p"
                className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent-violet)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent-violet)]"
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

            <Reveal
              delay={0.1}
              className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted shadow-[0_1rem_2.5rem_-1.75rem_color-mix(in_srgb,var(--deep)_20%,transparent)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-card">
                <Media
                  src={help.imageSrc}
                  alt={help.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <span className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--accent)]">
                  {help.label}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground">
                  {help.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                  {help.description}
                </p>
                <div className="mt-5">
                  <ButtonExpand
                    text={help.cta.text}
                    href={help.cta.href}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto sm:min-w-[11rem]"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right accordion list */}
          <div className="divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-btn-${index}`;

              return (
                <div key={item.title} className="px-6 sm:px-7">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left font-[family-name:var(--font-heading)] text-[clamp(1rem,1.25vw,1.125rem)] font-semibold leading-[1.4] tracking-[-0.01em] text-foreground transition-colors duration-200 hover:text-accent"
                    >
                      <span>{item.title}</span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border bg-background text-muted-foreground"
                        }`}
                      >
                        {isOpen ? (
                          <Minus aria-hidden="true" className="size-4" strokeWidth={2} />
                        ) : (
                          <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
                        )}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[42rem] pb-6 text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

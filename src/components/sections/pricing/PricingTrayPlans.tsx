import { Check, Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import DroppingCards from "@/components/showcase/DroppingCards";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;
const ITEM_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

type Plan = {
  name: string;
  description?: string;
  price: string;
  period?: string;
  note?: string;
  features: string[];
  includesPrevious?: boolean;
  highlighted?: boolean;
  cta: { text: string; href: string };
};

type Enterprise = {
  label?: string;
  title: string;
  description?: string;
  cta: { text: string; href: string };
};

type PricingTrayPlansProps = {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  items: Plan[];
  enterprise?: Enterprise;
  ariaLabel?: string;
  className?: string;
};

type CardTone = {
  surface: string;
  tray: string;
  muted: string;
  divider: string;
  icon: string;
  button: string;
  glow?: boolean;
};

const getCardTone = (plan: Plan, index: number): CardTone => {
  if (plan.highlighted) {
    return {
      surface: "relative isolate bg-deep text-deep-foreground",
      tray: "bg-deep-foreground/[0.06]",
      muted: "text-deep-foreground/75",
      divider: "border-deep-foreground/15",
      icon: "text-accent",
      button: "btn-primary btn-lime",
      glow: true,
    };
  }
  if (index % 3 === 2) {
    return {
      surface: "relative isolate bg-accent text-accent-foreground",
      tray: "bg-accent-foreground/10",
      muted: "text-accent-foreground/85",
      divider: "border-accent-foreground/20",
      icon: "text-accent-foreground",
      button: "btn-secondary bg-background text-foreground",
    };
  }
  return {
    surface: "bg-card text-card-foreground",
    tray: "bg-background/75",
    muted: "text-muted-foreground",
    divider: "border-foreground/10",
    icon: "text-muted-foreground",
    button: "btn-secondary bg-background text-foreground",
  };
};

const PricingTrayPlans = ({ tag, title, highlight, description, items, enterprise, ariaLabel, className }: PricingTrayPlansProps) => {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap"
          >
            {tag}
          </motion.p>
        )}
        <MakroTitle
          text={title}
          highlight={highlight}
          className="mt-5 max-w-[16em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
        />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="mt-5 max-w-[30em] text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground text-balance"
          >
            {description}
          </motion.p>
        )}
        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] w-full">
          <DroppingCards
            items={items}
            visibleCount={3}
            showIndicators
            ariaLabel={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")}
            getKey={(plan, index) => `${index}-${plan.name}`}
            getLabel={(plan) => plan.name}
            cardClassName={(plan, index) =>
              cn(
                getCardTone(plan, index).surface,
                "p-[clamp(1.25rem,2.4vw,2rem)]",
              )
            }
            renderCard={(plan, index) => {
              const tone = getCardTone(plan, index);
              return (
                <div className="relative flex h-full flex-col gap-[clamp(1.25rem,2.4vw,2rem)] md:flex-row md:items-stretch">
                  {tone.glow && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-[20%] -top-[50%] -z-1 aspect-square w-[65%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_32%,transparent),transparent)]"
                    />
                  )}
                  <div className="flex min-w-0 flex-col justify-between gap-[clamp(1.25rem,2.4vw,2rem)] p-[clamp(0.25rem,0.8vw,0.75rem)] md:w-[46%]">
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.15] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">
                        {plan.name}
                      </h3>
                      {plan.description && (
                        <p className={cn("mt-3 max-w-[26em] text-pretty text-[length:var(--text-body)] leading-[1.55]", tone.muted)}>
                          {plan.description}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-[clamp(1.25rem,2.2vw,1.75rem)]">
                      <div className="flex flex-col gap-1.5">
                        {plan.note && (
                          <p className={cn("text-[length:var(--text-small)] leading-[1.5] whitespace-nowrap", tone.muted)}>
                            {plan.note}
                          </p>
                        )}
                        <p className="font-[family-name:var(--font-heading)] text-[length:clamp(2.5rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.04em] [overflow-wrap:anywhere]">
                          {plan.price}
                        </p>
                        {plan.period && (
                          <p className={cn("text-[length:var(--text-small)] leading-[1.5]", tone.muted)}>
                            {plan.period}
                          </p>
                        )}
                      </div>
                      <a href={plan.cta.href} className={cn(tone.button, "w-full sm:w-auto")}>
                        {plan.cta.text}
                      </a>
                    </div>
                  </div>
                  <div className={cn("flex flex-1 flex-col justify-center rounded-[var(--radius-image)] px-[clamp(1rem,2vw,1.75rem)] py-[clamp(0.5rem,1.2vw,1rem)]", tone.tray)}>
                    <ul className="flex flex-col">
                      {plan.features.map((feature, featureIndex) => {
                        const Icon = plan.includesPrevious && featureIndex === 0 ? Check : Plus;
                        return (
                          <li
                            key={`${featureIndex}-${feature}`}
                            className={cn("flex items-start gap-3 border-b py-3.5 last:border-b-0", tone.divider)}
                          >
                            <Icon aria-hidden="true" className={cn("mt-[0.2em] size-4 shrink-0", tone.icon)} strokeWidth={1.5} />
                            <p className="min-w-0 text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                              {feature}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            }}
          />
          {enterprise && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ITEM_VIEW}
              transition={{ ...SPRING, delay: 0.1 }}
              className="relative isolate mt-[clamp(2.5rem,5vw,3.5rem)] flex flex-col gap-6 overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground p-[clamp(1.5rem,2.6vw,2.25rem)] lg:flex-row lg:items-center lg:justify-between lg:gap-12"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[120%] -z-1 aspect-square w-[60%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_22%,transparent),transparent)]" />
              <div className="flex min-w-0 flex-col items-start">
                {enterprise.label && (
                  <p className="rounded-full bg-accent px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-accent-foreground whitespace-nowrap">{enterprise.label}</p>
                )}
                <h3 className={cn("text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] text-balance [overflow-wrap:anywhere]", enterprise.label && "mt-4")}>
                  {enterprise.title}
                </h3>
                {enterprise.description && (
                  <p className="mt-3 max-w-[34em] text-[length:var(--text-body)] leading-[1.6] text-deep-foreground/70">{enterprise.description}</p>
                )}
              </div>
              <a href={enterprise.cta.href} className="btn-primary btn-lime btn-lg w-full shrink-0 lg:w-auto lg:min-w-[clamp(14rem,24vw,22rem)]">
                {enterprise.cta.text}
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PricingTrayPlans;

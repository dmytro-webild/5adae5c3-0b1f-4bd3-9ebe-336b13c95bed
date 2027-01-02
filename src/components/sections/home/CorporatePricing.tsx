import { Check, Minus } from "lucide-react";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Reveal from "@/components/kit/Reveal";
import DroppingCards from "@/components/showcase/DroppingCards";

type Plan = {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  cta: { text: string; href: string };
};

type Enterprise = {
  label: string;
  title: string;
  description: string;
  cta: { text: string; href: string };
};

type CorporatePricingProps = {
  tag: string;
  title: string;
  description: string;
  items: Plan[];
  enterprise: Enterprise;
};

type CardStyle = {
  card: string;
  tray: string;
  badge: string;
  badgeText: string;
  title: string;
  muted: string;
  divider: string;
  checkWrap: string;
  featureText: string;
  buttonVariant: "primary" | "secondary" | "deep" | "glass";
  glow?: string;
};

const getCardStyle = (plan: Plan, index: number): CardStyle => {
  if (plan.highlighted) {
    return {
      card: "relative isolate border-2 border-accent/70 bg-deep text-deep-foreground",
      tray: "border border-white/12 bg-white/[0.06]",
      badge: "bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-white",
      badgeText: "Recommended",
      title: "text-white",
      muted: "text-deep-foreground/75",
      divider: "border-white/15",
      checkWrap: "bg-cyan-400/20 text-cyan-300",
      featureText: "text-white/90",
      buttonVariant: "deep",
      glow: "bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_38%,transparent),transparent)]",
    };
  }
  if (index % 3 === 2) {
    return {
      card: "relative isolate border border-indigo-400/40 bg-[linear-gradient(135deg,#2563eb_0%,#4f46e5_58%,#7c3aed_100%)] text-white",
      tray: "border border-white/20 bg-white/[0.12] backdrop-blur-sm",
      badge: "bg-white/20 text-white",
      badgeText: "Full Coaching",
      title: "text-white",
      muted: "text-white/85",
      divider: "border-white/20",
      checkWrap: "bg-white/22 text-white",
      featureText: "text-white",
      buttonVariant: "glass",
      glow: "bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)]",
    };
  }
  return {
    card: "relative isolate border border-border bg-muted text-foreground",
    tray: "border border-border bg-[color-mix(in_srgb,var(--accent-teal)_6%,var(--background))]",
    badge: "bg-[color-mix(in_srgb,var(--accent-teal)_12%,transparent)] text-[var(--accent-teal)]",
    badgeText: "Free Tier",
    title: "text-foreground",
    muted: "text-muted-foreground",
    divider: "border-border",
    checkWrap: "bg-[color-mix(in_srgb,var(--accent-teal)_14%,transparent)] text-[var(--accent-teal)]",
    featureText: "text-foreground",
    buttonVariant: "primary",
    glow: "bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-teal)_14%,transparent),transparent)]",
  };
};

const COMPARE_ROWS: { label: string; values: (string | boolean)[] }[] = [
  { label: "Practice questions", values: ["500+", "50,000+", "50,000+"] },
  { label: "CodeSpace environment", values: ["Basic", "Full interactive", "Full interactive"] },
  { label: "Community forum & study planner", values: [true, true, true] },
  { label: "Resume Builder and Checker", values: [false, true, true] },
  { label: "Company interview prep", values: [false, true, true] },
  { label: "1-on-1 expert tutoring", values: [false, false, true] },
  { label: "English language coaching", values: [false, false, true] },
  { label: "Hiring Radar priority access", values: [false, false, true] },
  { label: "Dedicated career advisor", values: [false, false, true] },
];

export default function CorporatePricing({
  tag,
  title,
  description,
  items,
  enterprise,
}: CorporatePricingProps) {
  return (
    <section
      aria-label={title}
      className="relative overflow-x-clip bg-[linear-gradient(180deg,var(--background)_0%,color-mix(in_srgb,var(--card)_55%,var(--background))_50%,var(--background)_100%)] py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center">
          <Reveal
            as="p"
            className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent-indigo)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent-indigo)]"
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
          <Reveal
            as="p"
            delay={0.14}
            className="mt-3 text-[length:var(--text-small)] font-medium text-muted-foreground"
          >
            Drag the top card sideways or use the arrows and tabs to browse every plan.
          </Reveal>
        </div>

        {/* Dropping Cards pricing stack */}
        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] w-full">
          <DroppingCards
            items={items}
            visibleCount={3}
            showIndicators
            ariaLabel={title}
            getKey={(plan, index) => `${index}-${plan.name}`}
            getLabel={(plan) => plan.name}
            cardClassName={(plan, index) =>
              `${getCardStyle(plan, index).card} p-[clamp(1.5rem,2.8vw,2.5rem)]`
            }
            renderCard={(plan, index) => {
              const s = getCardStyle(plan, index);
              return (
                <div className="relative flex h-full flex-col gap-[clamp(1.5rem,2.6vw,2.5rem)] md:flex-row md:items-stretch">
                  {s.glow && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-[18%] -top-[48%] -z-1 aspect-square w-[62%] rounded-full ${s.glow}`}
                    />
                  )}

                  <div className="flex min-w-0 flex-col justify-between gap-8 md:w-[46%]">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3
                          className={`font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-semibold leading-[1.15] tracking-[-0.03em] ${s.title}`}
                        >
                          {plan.name}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[0.75rem] font-semibold leading-none ${s.badge}`}
                        >
                          {s.badgeText}
                        </span>
                      </div>
                      <p
                        className={`mt-3 max-w-[28em] text-pretty text-[length:var(--text-body)] leading-[1.6] ${s.muted}`}
                      >
                        {plan.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-6">
                      <div className={`w-full border-t pt-6 ${s.divider}`}>
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                            {plan.price}
                          </span>
                          <span className={`text-[length:var(--text-small)] font-medium ${s.muted}`}>
                            / {plan.period}
                          </span>
                        </div>
                      </div>
                      <ButtonExpand
                        text={plan.cta.text}
                        href={plan.cta.href}
                        variant={s.buttonVariant}
                        size="md"
                        className="w-full sm:w-auto sm:min-w-[13.5rem]"
                      />
                    </div>
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-center rounded-[var(--radius-image)] p-[clamp(1.25rem,2.2vw,1.75rem)] ${s.tray}`}
                  >
                    <p
                      className={`mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.08em] ${s.muted}`}
                    >
                      What’s included
                    </p>
                    <ul className="flex flex-col gap-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${s.checkWrap}`}
                          >
                            <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                          </span>
                          <span className={`text-[length:var(--text-body)] leading-[1.5] ${s.featureText}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }}
          />
        </div>

        {/* Plan comparison matrix derived from existing plan tiers */}
        <Reveal
          delay={0.12}
          className="mt-[clamp(3rem,5vw,4.25rem)] overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted shadow-[0_1.25rem_3rem_-2rem_color-mix(in_srgb,var(--deep)_18%,transparent)]"
        >
          <div className="flex flex-col gap-2 border-b border-border bg-[linear-gradient(90deg,color-mix(in_srgb,var(--accent)_7%,var(--muted)),color-mix(in_srgb,var(--accent-indigo)_7%,var(--muted)))] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <h3 className="font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground">
              Side-by-side plan comparison
            </h3>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              Compare every included tool across tiers
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-background/70">
                  <th className="px-6 py-4 text-[length:var(--text-small)] font-semibold text-muted-foreground sm:px-8">
                    Feature
                  </th>
                  {items.map((plan, idx) => (
                    <th
                      key={plan.name}
                      className={`px-5 py-4 text-center text-[length:var(--text-small)] font-semibold ${
                        idx === 1
                          ? "text-[var(--accent)]"
                          : idx === 2
                            ? "text-[var(--accent-indigo)]"
                            : "text-foreground"
                      }`}
                    >
                      {plan.name}
                      <span className="mt-0.5 block text-[0.75rem] font-normal text-muted-foreground">
                        {plan.price}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="transition-colors hover:bg-background/60">
                    <td className="px-6 py-3.5 text-[length:var(--text-small)] font-medium text-foreground sm:px-8">
                      {row.label}
                    </td>
                    {row.values.map((val, colIdx) => (
                      <td
                        key={`${row.label}-${items[colIdx]?.name ?? colIdx}`}
                        className={`px-5 py-3.5 text-center ${
                          colIdx === 1 ? "bg-[color-mix(in_srgb,var(--accent)_4%,transparent)]" : ""
                        }`}
                      >
                        {typeof val === "boolean" ? (
                          val ? (
                            <span className="mx-auto inline-flex size-6 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--accent-emerald)_14%,transparent)] text-[var(--accent-emerald)]">
                              <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                            </span>
                          ) : (
                            <span className="mx-auto inline-flex size-6 items-center justify-center rounded-full bg-background text-muted-foreground/50">
                              <Minus aria-hidden="true" className="size-3.5" strokeWidth={2} />
                            </span>
                          )
                        ) : (
                          <span className="text-[length:var(--text-small)] font-semibold text-foreground">
                            {val}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Enterprise callout bar */}
        <Reveal
          delay={0.2}
          className="relative isolate mt-8 flex flex-col gap-6 overflow-hidden rounded-[var(--radius-card)] bg-deep p-7 text-deep-foreground shadow-[0_1.75rem_4rem_-2rem_color-mix(in_srgb,var(--deep)_50%,transparent)] sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 -z-1 size-[24rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-violet)_38%,transparent),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-24 -z-1 size-[20rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_32%,transparent),transparent)]"
          />
          <div className="max-w-[40rem]">
            <span className="inline-flex rounded-full bg-[linear-gradient(135deg,#2563eb,#7c3aed)] px-3 py-1 text-[0.75rem] font-semibold text-white">
              {enterprise.label}
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.2] tracking-[-0.03em] text-white">
              {enterprise.title}
            </h3>
            <p className="mt-2.5 text-pretty text-[length:var(--text-body)] leading-[1.6] text-deep-foreground/75">
              {enterprise.description}
            </p>
          </div>
          <ButtonExpand
            text={enterprise.cta.text}
            href={enterprise.cta.href}
            variant="deep"
            size="lg"
            className="w-full shrink-0 sm:w-auto sm:min-w-[16rem]"
          />
        </Reveal>
      </div>
    </section>
  );
}

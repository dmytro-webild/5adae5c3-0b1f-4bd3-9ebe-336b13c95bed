import { Check } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";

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
      className="relative bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center">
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
          <Reveal
            as="p"
            delay={0.1}
            className="mx-auto mt-4 max-w-[34rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </Reveal>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {items.map((plan, index) => {
            const featured = Boolean(plan.highlighted);
            return (
              <Reveal key={plan.name} delay={0.08 + index * 0.08} className="flex">
                <div
                  className={`relative flex w-full flex-col rounded-[var(--radius-card)] p-7 sm:p-8 ${
                    featured
                      ? "border-2 border-accent bg-deep text-deep-foreground shadow-[0_1.75rem_3.5rem_-1.75rem_color-mix(in_srgb,var(--deep)_50%,transparent)]"
                      : "border border-border bg-muted text-foreground"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.02em] ${
                        featured ? "text-deep-foreground" : "text-foreground"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {featured && (
                      <span className="rounded-full bg-accent px-3 py-1 text-[0.75rem] font-semibold leading-none text-accent-foreground">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3 text-[length:var(--text-small)] leading-[1.6] ${
                      featured ? "text-deep-foreground/75" : "text-muted-foreground"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div
                    className={`mt-6 border-y py-6 ${
                      featured ? "border-deep-foreground/15" : "border-border"
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-[family-name:var(--font-heading)] text-[clamp(2.25rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">
                        {plan.price}
                      </span>
                      <span
                        className={`text-[length:var(--text-small)] ${
                          featured ? "text-deep-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        / {plan.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                            featured
                              ? "bg-accent/25 text-accent-foreground"
                              : "bg-accent/10 text-accent"
                          }`}
                        >
                          <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                        </span>
                        <span
                          className={`text-[length:var(--text-small)] leading-[1.5] ${
                            featured ? "text-deep-foreground/90" : "text-foreground"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div data-tone={featured ? "deep" : undefined} className="mt-8">
                    <SmartLink
                      href={plan.cta.href}
                      className={
                        featured
                          ? "btn-primary w-full justify-center font-medium"
                          : "btn-secondary btn-nav w-full justify-center font-medium"
                      }
                    >
                      {plan.cta.text}
                    </SmartLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Enterprise callout bar */}
        <Reveal
          delay={0.2}
          className="mt-8 flex flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-card/55 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
        >
          <div className="max-w-[40rem]">
            <span className="inline-flex rounded-md bg-deep px-2.5 py-1 text-[0.75rem] font-semibold text-deep-foreground">
              {enterprise.label}
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.2] tracking-[-0.03em] text-foreground">
              {enterprise.title}
            </h3>
            <p className="mt-2.5 text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
              {enterprise.description}
            </p>
          </div>
          <SmartLink
            href={enterprise.cta.href}
            className="btn-primary shrink-0 justify-center font-medium"
          >
            {enterprise.cta.text}
          </SmartLink>
        </Reveal>
      </div>
    </section>
  );
}

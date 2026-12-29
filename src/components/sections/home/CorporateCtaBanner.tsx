import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";

type CtaLink = {
  text: string;
  href: string;
};

type CorporateCtaBannerProps = {
  tag: string;
  title: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  imageSrc: string;
  imageAlt: string;
};

export default function CorporateCtaBanner({
  tag,
  title,
  description,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
}: CorporateCtaBannerProps) {
  return (
    <section
      aria-label={title}
      className="relative bg-background py-[calc(var(--section-space)*0.65)]"
    >
      <div className="relative mx-auto w-[var(--container)] overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground shadow-[0_1.75rem_4rem_-2rem_color-mix(in_srgb,var(--deep)_50%,transparent)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 size-[26rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_28%,transparent),transparent)]"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 p-[clamp(1.75rem,4.5vw,4rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div>
            <Reveal as="p" className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-accent">
              {tag}
            </Reveal>
            <Reveal
              as="h2"
              delay={0.05}
              className="mt-3 max-w-[15ch] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-deep-foreground"
            >
              {title}
            </Reveal>
            <Reveal
              as="p"
              delay={0.1}
              className="mt-4 max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-deep-foreground/75"
            >
              {description}
            </Reveal>

            <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div data-tone="deep" className="flex sm:inline-flex">
                <SmartLink
                  href={primaryCta.href}
                  className="btn-primary btn-lg w-full justify-center font-medium sm:w-auto"
                >
                  {primaryCta.text}
                </SmartLink>
              </div>
              <SmartLink
                href={secondaryCta.href}
                className="btn-secondary btn-lg justify-center font-medium"
              >
                {secondaryCta.text}
              </SmartLink>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[var(--radius-image)] border border-deep-foreground/15 bg-deep-foreground/5 p-2 shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-image)*0.75)]">
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

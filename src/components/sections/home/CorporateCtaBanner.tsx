import ButtonExpand from "@/components/buttons/ButtonExpand";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";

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
      <div className="relative mx-auto w-[var(--container)] overflow-hidden rounded-[var(--radius-card)] bg-[linear-gradient(135deg,#0b1120_0%,#1e3a8a_55%,#4c1d95_100%)] text-white shadow-[0_1.75rem_4rem_-2rem_color-mix(in_srgb,var(--deep)_55%,transparent)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.28),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.3),transparent)]"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 p-[clamp(1.75rem,4.5vw,4rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div>
            <Reveal
              as="p"
              className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-400/12 px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-cyan-200"
            >
              {tag}
            </Reveal>
            <Reveal
              as="h2"
              delay={0.05}
              className="mt-4 max-w-[15ch] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
            >
              {title}
            </Reveal>
            <Reveal
              as="p"
              delay={0.1}
              className="mt-4 max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-white/80"
            >
              {description}
            </Reveal>

            <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonExpand
                text={primaryCta.text}
                href={primaryCta.href}
                variant="deep"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[12rem]"
              />
              <ButtonExpand
                text={secondaryCta.text}
                href={secondaryCta.href}
                variant="glass"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[13rem]"
              />
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[var(--radius-image)] border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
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

import Reveal from "@/components/kit/Reveal";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";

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
  if (items.length === 0) return null;

  return (
    <section
      aria-label={title}
      className="relative bg-transparent py-[calc(var(--section-space)*0.65)]"
    >
      <div className="relative mx-auto w-[var(--container)] overflow-hidden rounded-[var(--radius-card)] bg-deep px-[clamp(1.5rem,4vw,4rem)] py-[clamp(3.25rem,6vw,5rem)] text-deep-foreground shadow-[0_1.75rem_4rem_-2rem_color-mix(in_srgb,var(--deep)_50%,transparent)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 size-[28rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_24%,transparent),transparent)]"
        />

        <div className="relative mx-auto mb-[clamp(2.5rem,5vw,3.5rem)] max-w-[40rem] text-center">
          <Reveal as="p" className="text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-accent">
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
            className="mx-auto mt-3 max-w-[32rem] text-pretty text-[length:var(--text-body)] leading-[1.6] text-deep-foreground/75"
          >
            {description}
          </Reveal>
        </div>

        <div className="relative">
          <LogoCardTestimonials
            tone="dark"
            ariaLabel={title}
            items={items.map((item) => ({
              logoText: item.company,
              quote: item.quote,
              name: item.name,
              role: item.role,
              imageSrc: item.imageSrc,
              imageAlt: item.imageAlt,
              stats: item.stats,
            }))}
          />
        </div>
      </div>
    </section>
  );
}

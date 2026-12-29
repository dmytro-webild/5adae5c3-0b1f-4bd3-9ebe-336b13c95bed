import { ArrowUpRight } from "lucide-react";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";

type EnvironmentItem = {
  title: string;
  tag: string;
  date: string;
  description: string;
  href: string;
  linkLabel: string;
  imageSrc: string;
  imageAlt: string;
};

type CorporateEnvironmentsProps = {
  tag: string;
  title: string;
  description: string;
  items: EnvironmentItem[];
};

export default function CorporateEnvironments({
  tag,
  title,
  description,
  items,
}: CorporateEnvironmentsProps) {
  return (
    <section
      aria-label={title}
      className="relative bg-transparent py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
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
          </div>
          <Reveal
            as="p"
            delay={0.1}
            className="max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </Reveal>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={0.08 + index * 0.08} className="flex">
              <SmartLink
                href={item.href}
                className="group flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_1.25rem_2.5rem_-1.5rem_color-mix(in_srgb,var(--deep)_22%,transparent)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-card">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-accent/10 px-2.5 py-1 text-[0.75rem] font-semibold text-accent">
                      {item.tag}
                    </span>
                    <span className="text-[0.75rem] font-medium text-muted-foreground">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h3)*0.72)] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 pb-6 text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-5 text-[length:var(--text-small)] font-semibold text-foreground">
                    <span>{item.linkLabel}</span>
                    <span className="flex size-8 items-center justify-center rounded-full border border-border bg-background transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                      <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.85} />
                    </span>
                  </div>
                </div>
              </SmartLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

type Stat = { label: string; value: string };

type Testimonial = {
  company: string;
  quote: string;
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
  stats?: Stat[];
};

type TestimonialSpotlightCarouselProps = {
  tag?: string;
  title: string;
  description?: string;
  items: Testimonial[];
  backgroundImageSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const TestimonialSpotlightCarousel = ({ tag, title, description, items, backgroundImageSrc, ariaLabel, className }: TestimonialSpotlightCarouselProps) => {
  const wash = backgroundImageSrc ?? items[0]?.imageSrc;
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip bg-background py-[calc(var(--section-space)/2)]", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[var(--section-space)] text-white">
        {wash && (
          <>
            <Media
              src={wash}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              data-wash=""
              className="pointer-events-none absolute inset-0 -z-2 size-full scale-[1.4] object-cover blur-[56px] saturate-[0.6]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/60 via-black/40 to-black/65" />
          </>
        )}
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
            {tag && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={HEADER_VIEW}
                transition={SPRING}
                className="mb-[20px] whitespace-nowrap rounded-full bg-white/10 px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-white"
              >
                {tag}
              </motion.p>
            )}
            <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]" />
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 72 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={HEADER_VIEW}
                transition={{ ...SPRING, delay: 0.15 }}
                className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-white/70"
              >
                {description}
              </motion.p>
            )}
          </div>
          <LogoCardTestimonials
            tone="dark"
            ariaLabel={ariaLabel ?? title}
            items={items.map((item) => ({
              logoSrc: item.logoSrc,
              logoAlt: item.logoAlt,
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
};

export default TestimonialSpotlightCarousel;

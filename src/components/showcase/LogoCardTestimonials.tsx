"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

gsap.registerPlugin(useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LogoMark = "circle" | "triangle" | "pills" | "diamond" | "ring";

type Stat = { label: string; value: string };

export type LogoCardTestimonial = {
  logo?: ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  logoText?: string;
  mark?: LogoMark;
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
  stats?: Stat[];
};

type LogoCardTestimonialsProps = {
  items: LogoCardTestimonial[];
  autoplay?: number;
  tone?: "dark" | "light";
  ariaLabel?: string;
  className?: string;
};

const MARKS: LogoMark[] = ["circle", "triangle", "pills", "diamond", "ring"];
const VISIBLE = 3;

const Mark = ({ mark }: { mark: LogoMark }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 text-accent" fill="currentColor">
    {mark === "circle" && <circle cx="12" cy="12" r="10" />}
    {mark === "triangle" && <path d="M12 3 22 20H2Z" />}
    {mark === "pills" && (
      <>
        <rect x="2" y="4" width="20" height="7" rx="3.5" />
        <rect x="2" y="13" width="13" height="7" rx="3.5" />
      </>
    )}
    {mark === "diamond" && <path d="M12 2 22 12 12 22 2 12Z" />}
    {mark === "ring" && <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="4" />}
  </svg>
);

const Logo = ({ item, index }: { item: LogoCardTestimonial; index: number }) => {
  if (item.logo) return <>{item.logo}</>;
  if (item.logoSrc) {
    return (
      <Media
        src={item.logoSrc}
        alt={item.logoAlt ?? item.logoText ?? ""}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="h-8 w-auto max-w-[10rem] object-contain object-left"
      />
    );
  }
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-[calc(var(--radius-button)*0.75)] bg-background">
        <Mark mark={item.mark ?? MARKS[index % MARKS.length]} />
      </div>
      {item.logoText && (
        <h3 className="font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h3)*0.75)] leading-[1.3] tracking-[-0.02em] [overflow-wrap:anywhere]">
          {item.logoText}
        </h3>
      )}
    </div>
  );
};

const LogoCardTestimonials = ({ items, autoplay = 6, tone = "dark", ariaLabel = "Testimonials", className }: LogoCardTestimonialsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(index: number) => void>(() => {});
  const activeRef = useRef(0);
  const count = items.length;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !count) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-item]", root);
      const shades = cards.map((el) => el.querySelector<HTMLElement>("[data-shade]"));
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root);
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]", root);
      const tilt = root.querySelector<HTMLElement>("[data-tilt]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const HALF = 0.45;
      let active = 0;
      activeRef.current = 0;
      let tl: gsap.core.Timeline | null = null;
      let timer: gsap.core.Tween | null = null;
      let visible = true;
      let entered = reduce;

      const depthOf = (i: number) => (i - active + count) % count;
      const slot = (d: number) => ({
        y: `${1.125 * Math.min(d, VISIBLE - 1)}rem`,
        scale: 1 - 0.05 * Math.min(d, VISIBLE - 1),
        x: 0,
        rotation: 0,
        opacity: d < VISIBLE ? 1 : 0,
        zIndex: count - d,
      });
      const shadeOf = (d: number) => ({ opacity: Math.min(d, VISIBLE - 1) * 0.08 });

      const sync = () => {
        if (!timer) return;
        if (visible) timer.resume();
        else timer.pause();
      };
      const startTimer = () => {
        timer?.kill();
        timer = null;
        gsap.set(fills, { scaleX: 0 });
        if (count < 2 || autoplay <= 0) return;
        timer = gsap.to(fills[active], { scaleX: 1, duration: autoplay, ease: "none", onComplete: () => goRef.current((active + 1) % count) });
        sync();
      };

      const place = (out = -1) => {
        tl?.kill();
        tl = gsap.timeline();
        cards.forEach((el, i) => {
          const d = depthOf(i);
          const { zIndex, ...rest } = slot(d);
          el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
          const flying = Math.abs(Number(gsap.getProperty(el, "x"))) > 1;
          if ((i === out || (flying && d !== 0)) && !reduce) {
            const w = el.offsetWidth;
            const narrow = window.innerWidth < 768;
            const room = window.innerWidth - el.getBoundingClientRect().left + Number(gsap.getProperty(el, "x")) - w * (narrow ? 0.85 : 0.6);
            const x = Math.max(w * 0.35, Math.min(w * 1.12, room));
            tl!
              .set(el, { zIndex: count + 1 }, 0)
              .to(el, { x, rotation: 6, scale: narrow ? 0.9 : 1, duration: HALF, ease: "power2.out" }, 0)
              .call(() => {
                el.dataset.status = "inactive";
              }, [], HALF)
              .set(el, { zIndex }, HALF)
              .to(el, { ...rest, opacity: 1, duration: HALF, ease: "power3.inOut" }, HALF);
            if (d >= VISIBLE) tl!.to(el, { opacity: 0, duration: 0.25, ease: "power1.out" }, HALF * 2 - 0.15);
            if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: HALF, ease: "power2.inOut" }, HALF);
            return;
          }
          el.dataset.status = d === 0 ? "active" : "inactive";
          const dur = reduce ? 0 : 0.6;
          if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: dur, ease: "power3.out" }, 0);
          tl!.set(el, { zIndex }, 0).to(el, { ...rest, duration: dur, ease: "power3.out" }, 0);
          if (d === 0 && !reduce) {
            const parts = [
              el.querySelector<HTMLElement>("[data-logo]"),
              el.querySelector<HTMLElement>("[data-quote]"),
              el.querySelector<HTMLElement>("[data-meta]"),
            ].filter((node): node is HTMLElement => Boolean(node));
            tl!.fromTo(
              parts,
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" },
              0.12,
            );
          }
        });
      };

      const goTo = (next: number) => {
        const normalized = ((next % count) + count) % count;
        if (normalized === active) return;
        const out = active;
        active = normalized;
        activeRef.current = active;
        dots.forEach((dot, i) => {
          dot.toggleAttribute("data-active", i === active);
          if (i === active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
        place(out);
        startTimer();
      };
      goRef.current = goTo;

      cards.forEach((el, i) => {
        gsap.set(el, { ...slot(depthOf(i)), transformOrigin: "50% 100%" });
        if (shades[i]) gsap.set(shades[i], shadeOf(depthOf(i)));
      });
      if (!reduce && tilt) {
        gsap.set(tilt, { rotationX: 26, rotationY: -12, y: 110, z: -240, transformOrigin: "50% 100%" });
        gsap.set(root, { opacity: 0 });
      }
      const enter = () => {
        if (entered || !tilt) return;
        entered = true;
        gsap.to(root, { opacity: 1, duration: 0.8, ease: "power2.out" });
        gsap.to(tilt, { rotationX: 0, rotationY: 0, y: 0, z: 0, duration: 1.6, ease: "expo.out" });
      };

      let inView = true;
      const onVisibility = () => {
        visible = !document.hidden && inView;
        sync();
      };
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) enter();
        onVisibility();
      });
      io.observe(root);
      document.addEventListener("visibilitychange", onVisibility);
      startTimer();

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        goRef.current = () => {};
      };
    },
    { scope: rootRef, dependencies: [count, autoplay] },
  );

  const isDark = tone === "dark";

  return (
    <div ref={rootRef} role="region" aria-roledescription="carousel" aria-label={ariaLabel} className={cn("mx-auto flex w-full max-w-[54rem] flex-col items-stretch gap-8 [perspective:1600px]", className)}>
      <div data-tilt className="grid w-full pb-10">
        {items.map((item, i) => (
          <figure
            key={`${i}-${item.name}-${item.logoText ?? ""}`}
            data-item
            data-effect-copy
            data-status={i === 0 ? "active" : "inactive"}
            aria-hidden={i !== 0}
            className="relative col-start-1 row-start-1 flex min-w-0 flex-col gap-[clamp(1.5rem,3vw,2.5rem)] overflow-hidden rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,3rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.5rem_transparent] transition-shadow duration-500 ease-out data-[status=active]:shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_45%,transparent)] [backface-visibility:hidden]"
          >
            <div data-logo className="flex items-center">
              <Logo item={item} index={i} />
            </div>

            <blockquote data-quote className="min-w-0">
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] text-pretty [overflow-wrap:anywhere]">
                “{item.quote}”
              </p>
            </blockquote>

            <div data-meta className="mt-auto flex flex-col gap-6 border-t border-foreground/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                {item.imageSrc && (
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-[var(--radius-image)] md:size-14">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.name}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                )}
                <figcaption className="flex min-w-0 flex-col gap-0.5">
                  <p className="truncate text-[length:var(--text-body-lg)] leading-[1.35]">{item.name}</p>
                  {item.role && <p className="truncate text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">{item.role}</p>}
                </figcaption>
              </div>

              {item.stats && item.stats.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 sm:justify-end sm:text-right">
                  {item.stats.map((stat, statIndex) => (
                    <div key={`${statIndex}-${stat.label}`} className="flex min-w-0 flex-col gap-0.5">
                      <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">{stat.label}</p>
                      <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.02em] text-accent [overflow-wrap:anywhere]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep opacity-0" />
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => goRef.current(activeRef.current - 1)}
              className={cn(
                "grid size-11 cursor-pointer place-items-center rounded-[calc(var(--radius-button)*0.75)] transition-colors duration-300",
                isDark ? "bg-deep-foreground/10 text-white hover:bg-deep-foreground/20" : "bg-card text-card-foreground hover:bg-secondary",
              )}
            >
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => goRef.current(activeRef.current + 1)}
              className={cn(
                "grid size-11 cursor-pointer place-items-center rounded-[calc(var(--radius-button)*0.75)] transition-colors duration-300",
                isDark ? "bg-deep-foreground/10 text-white hover:bg-deep-foreground/20" : "bg-card text-card-foreground hover:bg-secondary",
              )}
            >
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="-m-1.5 flex flex-wrap items-center justify-end">
            {items.map((item, i) => (
              <button
                key={`dot-${i}-${item.name}`}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === 0 ? "true" : undefined}
                data-dot
                data-active={i === 0 || undefined}
                onClick={() => goRef.current(i)}
                className="group/dot cursor-pointer p-1.5"
              >
                <div
                  className={cn(
                    "relative h-2 w-2 overflow-hidden rounded-full transition-[width] duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[active]/dot:w-10",
                    isDark ? "bg-white/20" : "bg-primary/20",
                  )}
                >
                  <div data-fill className={cn("absolute inset-0 origin-left", isDark ? "bg-accent" : "bg-primary")} style={{ transform: "scaleX(0)" }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoCardTestimonials;

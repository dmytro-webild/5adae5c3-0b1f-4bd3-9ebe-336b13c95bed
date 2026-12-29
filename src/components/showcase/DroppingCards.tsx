"use client";

import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(Draggable, CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type DroppingCardsProps<T> = {
  items: T[];
  renderCard: (item: T, index: number) => ReactNode;
  getLabel?: (item: T, index: number) => string;
  getKey?: (item: T, index: number) => string;
  cardClassName?: (item: T, index: number) => string;
  visibleCount?: number;
  duration?: number;
  dragThresholdPercent?: number;
  ariaLabel?: string;
  className?: string;
  showIndicators?: boolean;
};

const MIN_TOTAL_FOR_LOOP = 5;

function DroppingCards<T>({
  items,
  renderCard,
  getLabel,
  getKey,
  cardClassName,
  visibleCount = 4,
  duration = 0.75,
  dragThresholdPercent = 20,
  ariaLabel = "Card stack",
  className,
  showIndicators = false,
}: DroppingCardsProps<T>) {
  const ref = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const jumpRef = useRef<((targetModIndex: number) => void) | null>(null);
  const [activeModIndex, setActiveModIndex] = useState(0);

  const count = items.length;
  const effectiveVisible = Math.max(1, Math.min(visibleCount, count));
  const total =
    count >= 3 && count < MIN_TOTAL_FOR_LOOP
      ? Math.ceil(MIN_TOTAL_FOR_LOOP / count) * count
      : count;

  useGSAP(
    () => {
      const stackEl = ref.current;
      const collectionEl = collectionRef.current;
      const list = listRef.current;
      const nextBtn = nextRef.current;
      const prevBtn = prevRef.current;
      if (!stackEl || !collectionEl || !list || !nextBtn || !prevBtn) return;
      const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-card]"));
      if (cards.length < 3 || count === 0) return;
      if (!CustomEase.get("osmo")) CustomEase.create("osmo", "0.625, 0.05, 0, 1");

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dur = reduce ? 0.01 : duration;
      const length = cards.length;
      let activeIndex = 0;
      let isAnimating = false;
      let dragCard: HTMLElement | null = null;
      let draggable: Draggable | null = null;
      let limitX = 1;
      let stepX = 0;
      let stepY = 0;
      let isActive = false;

      const mod = (n: number, m: number) => ((n % m) + m) % m;
      const cardAt = (offset: number) => cards[mod(activeIndex + offset, length)];

      const updateOffsets = () => {
        const styles = getComputedStyle(collectionEl);
        const padRight = parseFloat(styles.paddingRight) || 0;
        const padLeft = parseFloat(styles.paddingLeft) || 0;
        const padBottom = parseFloat(styles.paddingBottom) || 0;
        const padTop = parseFloat(styles.paddingTop) || 0;
        const steps = Math.max(1, effectiveVisible - 1);
        stepX = (Math.max(padRight, padLeft) / steps) * (padLeft > padRight ? -1 : 1);
        stepY = (Math.max(padBottom, padTop) / steps) * (padTop > padBottom ? -1 : 1);
      };

      const magnetize = (raw: number, limit: number) =>
        (Math.sign(raw) || 1) * limit * Math.tanh(Math.abs(raw) / limit);

      const applyState = () => {
        updateOffsets();
        cards.forEach((card) => {
          gsap.set(card, {
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            touchAction: "auto",
          });
          card.setAttribute("aria-hidden", "true");
          card.setAttribute("inert", "");
        });

        for (let depth = 0; depth < effectiveVisible; depth++) {
          const card = cardAt(depth);
          gsap.set(card, {
            opacity: 1,
            zIndex: 999 - depth,
            pointerEvents: depth === 0 ? "auto" : "none",
            x: stepX * depth,
            y: stepY * depth,
          });
        }

        dragCard = cardAt(0);
        dragCard.setAttribute("aria-hidden", "false");
        dragCard.removeAttribute("inert");
        setActiveModIndex(mod(activeIndex, count));

        const rect = dragCard.getBoundingClientRect();
        limitX = rect.width || 1;

        draggable?.kill();
        const card = dragCard;
        [draggable] = Draggable.create(card, {
          type: "x",
          inertia: false,
          dragClickables: false,
          allowNativeTouchScrolling: true,
          onPress() {
            if (isAnimating) return;
            gsap.killTweensOf(card);
            gsap.set(card, { zIndex: 2000, opacity: 1 });
          },
          onDrag() {
            if (isAnimating) return;
            gsap.set(card, {
              x: magnetize(this.x, limitX),
              opacity: 1,
            });
          },
          onRelease() {
            if (isAnimating) return;
            const currentX = Number(gsap.getProperty(card, "x"));
            if (Math.abs(currentX) < 1) {
              gsap.set(card, { x: 0, zIndex: 999 });
              return;
            }
            const moved = (Math.abs(currentX) / limitX) * 100;
            if (moved >= dragThresholdPercent) {
              animateNext(true, currentX);
              return;
            }
            gsap.to(card, {
              x: 0,
              opacity: 1,
              duration: reduce ? 0.01 : 1,
              ease: "elastic.out(1, 0.7)",
              onComplete: applyState,
            });
          },
        });
        gsap.set(card, { touchAction: "pan-y" });
      };

      const animateNext = (fromDrag = false, releaseX = 0) => {
        if (isAnimating) return;
        isAnimating = true;
        const outgoing = cardAt(0);
        const incomingBack = cardAt(effectiveVisible);
        const tl = gsap.timeline({
          defaults: { duration: dur, ease: "osmo" },
          onComplete: () => {
            activeIndex = mod(activeIndex + 1, length);
            applyState();
            isAnimating = false;
          },
        });
        gsap.set(outgoing, { zIndex: 2000, opacity: 1 });
        if (fromDrag) gsap.set(outgoing, { x: releaseX });
        tl.to(outgoing, { yPercent: 200 }, 0);
        tl.to(outgoing, { opacity: 0, duration: dur * 0.22, ease: "none" }, dur * 0.36);
        for (let depth = 1; depth < effectiveVisible; depth++) {
          tl.to(
            cardAt(depth),
            {
              zIndex: 999 - (depth - 1),
              x: stepX * (depth - 1),
              y: stepY * (depth - 1),
            },
            0,
          );
        }
        gsap.set(incomingBack, {
          opacity: 0,
          zIndex: 999 - effectiveVisible,
          x: stepX * effectiveVisible,
          y: stepY * effectiveVisible,
        });
        tl.to(
          incomingBack,
          {
            opacity: 1,
            x: stepX * (effectiveVisible - 1),
            y: stepY * (effectiveVisible - 1),
          },
          0,
        );
      };

      const animatePrev = () => {
        if (isAnimating) return;
        isAnimating = true;
        const incomingTop = cardAt(-1);
        const leavingBack = cardAt(effectiveVisible - 1);
        const tl = gsap.timeline({
          defaults: { duration: dur, ease: "osmo" },
          onComplete: () => {
            activeIndex = mod(activeIndex - 1, length);
            applyState();
            isAnimating = false;
          },
        });
        gsap.set(leavingBack, { zIndex: 1 });
        gsap.set(incomingTop, {
          opacity: 0,
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: -200,
          zIndex: 2000,
        });
        tl.to(incomingTop, { yPercent: 0 }, 0);
        tl.to(incomingTop, { opacity: 1, duration: dur * 0.22, ease: "none" }, dur * 0.28);
        for (let depth = 0; depth < effectiveVisible - 1; depth++) {
          tl.to(
            cardAt(depth),
            {
              zIndex: 999 - (depth + 1),
              x: stepX * (depth + 1),
              y: stepY * (depth + 1),
            },
            0,
          );
        }
        tl.to(
          leavingBack,
          { opacity: 0, x: stepX * effectiveVisible, y: stepY * effectiveVisible },
          0,
        );
      };

      jumpRef.current = (targetModIndex: number) => {
        if (isAnimating) return;
        const currentMod = mod(activeIndex, count);
        const target = mod(targetModIndex, count);
        if (target === currentMod) return;
        const forward = mod(target - currentMod, count);
        const backward = mod(currentMod - target, count);
        if (forward === 1) {
          animateNext(false);
        } else if (backward === 1) {
          animatePrev();
        } else {
          activeIndex = mod(activeIndex + forward, length);
          applyState();
        }
      };

      applyState();

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isActive = entry.isIntersecting && entry.intersectionRatio >= 0.45;
          });
        },
        { threshold: [0, 0.45, 1] },
      );
      io.observe(stackEl);

      const onKeyDown = (e: KeyboardEvent) => {
        if (!isActive || isAnimating) return;
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase() ?? "";
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          target?.isContentEditable
        ) {
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          animateNext(false);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          animatePrev();
        }
      };
      window.addEventListener("keydown", onKeyDown);

      const onNext = () => animateNext(false);
      nextBtn.addEventListener("click", onNext);
      prevBtn.addEventListener("click", onPrev);

      function onPrev() {
        animatePrev();
      }

      const ro = new ResizeObserver(() => {
        if (!isAnimating) applyState();
      });
      ro.observe(stackEl);

      return () => {
        jumpRef.current = null;
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("keydown", onKeyDown);
        nextBtn.removeEventListener("click", onNext);
        prevBtn.removeEventListener("click", onPrev);
        draggable?.kill();
      };
    },
    { scope: ref, dependencies: [total, count, effectiveVisible, duration, dragThresholdPercent] },
  );

  if (count === 0) return null;

  if (count < 3) {
    return (
      <div className={cn("grid w-full grid-cols-1 gap-[var(--gap)] lg:grid-cols-2", className)}>
        {items.map((item, index) => (
          <div
            key={getKey ? getKey(item, index) : `${index}`}
            className={cn(
              "rounded-[var(--radius-card)] shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_45%,transparent)]",
              cardClassName?.(item, index),
            )}
          >
            {renderCard(item, index)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={cn("flex w-full flex-col items-center gap-[clamp(1.75rem,3vw,2.5rem)]", className)}
    >
      <div
        ref={collectionRef}
        className="mx-auto w-full max-w-[60rem] pb-[2.75rem] pr-[1.5rem] sm:pb-[3.75rem] sm:pr-[2.5rem] md:pb-[4.5rem] md:pr-[3.75rem]"
      >
        <div ref={listRef} className="grid w-full">
          {Array.from({ length: total }, (_, i) => {
            const itemIndex = i % count;
            const item = items[itemIndex];
            const copy = Math.floor(i / count);
            const itemKey = getKey ? getKey(item, itemIndex) : `${itemIndex}`;
            return (
              <div
                key={`${itemKey}-${copy}`}
                data-card
                className="relative col-start-1 row-start-1 touch-pan-y select-none will-change-[transform,opacity]"
              >
                <div
                  className={cn(
                    "flex h-full w-full cursor-grab flex-col overflow-hidden rounded-[var(--radius-card)] shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_45%,transparent)] active:cursor-grabbing",
                    cardClassName?.(item, itemIndex),
                  )}
                >
                  {renderCard(item, itemIndex)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous card"
          className="group/ctrl flex size-[3rem] shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-card-foreground transition-[transform,background-color] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="size-[1.125rem] -scale-x-100"
          >
            <path
              d="M2 9h13M10 4l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {showIndicators && getLabel && (
          <div
            role="group"
            aria-label={ariaLabel}
            className="flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-card p-1.5"
          >
            {items.map((item, idx) => {
              const active = idx === activeModIndex;
              const label = getLabel(item, idx);
              return (
                <button
                  key={getKey ? getKey(item, idx) : `${idx}-${label}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => jumpRef.current?.(idx)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-1.5 text-[length:var(--text-label)] leading-[1.3] whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-background hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        <button
          ref={nextRef}
          type="button"
          aria-label="Next card"
          className="group/ctrl flex size-[3rem] shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-[transform,background-color] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="size-[1.125rem]"
          >
            <path
              d="M2 9h13M10 4l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default DroppingCards;

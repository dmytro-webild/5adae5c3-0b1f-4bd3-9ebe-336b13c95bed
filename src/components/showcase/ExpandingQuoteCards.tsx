"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CircleCheck, Plus } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon, { type IconName } from "@/components/kit/Icon";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ExpandingCard = {
  tag: string;
  icon?: IconName;
  title: string;
  description?: string;
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
};

type ExpandingQuoteCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items: ExpandingCard[];
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
};

const OPEN_WEIGHT = 60;
const CLOSED_WEIGHT = 19;
const REVEAL = { type: "spring", bounce: 0.2, duration: 1 } as const;

const ExpandingQuoteCards = ({
  tag,
  title,
  description,
  items,
  initialIndex = 0,
  className = "",
  ariaLabel,
}: ExpandingQuoteCardsProps) => {
  const [active, setActive] = useState(initialIndex);
  const reduce = useReducedMotion();
  const transition = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.5, bounce: 0 };
  const n = items.length;

  if (n === 0) return null;

  const totalWeight = OPEN_WEIGHT + CLOSED_WEIGHT * (n - 1);

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title ?? items.map((item) => item.title).join(", ")}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      {title && (
        <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col items-center text-center">
          {tag && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={REVEAL}
              className="mb-5 whitespace-nowrap rounded-full bg-background px-3.5 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-foreground"
            >
              {tag}
            </motion.p>
          )}
          <MakroTitle
            text={title}
            className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]"
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 72 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={REVEAL}
              className="mt-4 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>
      )}

      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={REVEAL}
          style={
            {
              "--open-w": `calc((100cqw - ${n - 1} * 0.75rem) * ${OPEN_WEIGHT / totalWeight} - 2.5rem)`,
              "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem) * ${CLOSED_WEIGHT / totalWeight} - 2.5rem)`,
            } as CSSProperties
          }
          className="@container flex w-full flex-col gap-3 min-[64rem]:h-[clamp(37rem,70svh,41rem)] min-[64rem]:flex-row"
        >
          {items.map((item, i) => {
            const open = i === active;
            return (
              <motion.div
                key={`${item.tag}-${item.title}`}
                role="button"
                tabIndex={0}
                aria-expanded={open}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                initial={false}
                animate={{ flexGrow: open ? OPEN_WEIGHT : CLOSED_WEIGHT }}
                transition={transition}
                className={cn(
                  "group relative flex min-w-0 basis-auto cursor-pointer flex-col overflow-hidden rounded-[var(--radius-card)] bg-background p-5 text-foreground outline-none transition-shadow duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card min-[64rem]:basis-0",
                  open
                    ? "shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_22%,transparent)]"
                    : "hover:bg-muted",
                )}
              >
                <div className="flex w-fit max-w-full flex-row items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3.5 min-[64rem]:max-w-[var(--closed-w)] min-[64rem]:flex-col min-[64rem]:items-start min-[64rem]:gap-2.5 min-[64rem]:rounded-none min-[64rem]:bg-transparent min-[64rem]:p-0 xl:flex-row xl:items-center xl:gap-2 xl:rounded-full xl:bg-card xl:py-1 xl:pl-1 xl:pr-3.5">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-background text-foreground min-[64rem]:size-8 min-[64rem]:bg-card min-[64rem]:text-card-foreground xl:size-7 xl:bg-background xl:text-foreground">
                    <Icon
                      name={item.icon ?? "sparkles"}
                      aria-hidden="true"
                      className="size-[15px]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="truncate text-[length:var(--text-label)] leading-[1.3] text-foreground min-[64rem]:whitespace-normal min-[64rem]:[overflow-wrap:anywhere] xl:truncate">
                    {item.tag}
                  </p>
                </div>

                <motion.div
                  initial={false}
                  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col pt-6 min-[64rem]:w-[var(--open-w)] min-[64rem]:pt-7">
                    <h3 className="max-w-[24ch] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-[var(--heading-weight)] leading-[1.15] tracking-[var(--heading-tracking)] text-foreground [overflow-wrap:anywhere]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-3 max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                    {item.imageSrc && (
                      <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] bg-card min-[64rem]:aspect-auto min-[64rem]:h-[clamp(11rem,17vw,14rem)]">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? ""}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>

                <div className="flex-1" />

                <motion.div
                  initial={false}
                  animate={{ opacity: open ? 0 : 1, scale: open ? 0.85 : 1 }}
                  transition={transition}
                  aria-hidden="true"
                  className={cn(
                    "absolute right-5 top-5 flex size-9 items-center justify-center rounded-[0.75rem] bg-card text-card-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground min-[64rem]:bottom-[7.5rem] min-[64rem]:left-5 min-[64rem]:right-auto min-[64rem]:top-auto",
                    open && "pointer-events-none",
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </motion.div>

                {item.note && (
                  <div className="mt-6 flex items-start gap-2.5 min-[64rem]:mt-5 min-[64rem]:w-[var(--closed-w)]">
                    <CircleCheck
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className={cn(
                        "mt-[1px] size-[18px] shrink-0 transition-colors duration-300",
                        open ? "text-accent" : "text-muted-foreground",
                      )}
                    />
                    <p
                      className={cn(
                        "text-pretty text-[length:var(--text-small)] leading-[1.45] transition-colors duration-300 [overflow-wrap:anywhere]",
                        open ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {item.note}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ExpandingQuoteCards;

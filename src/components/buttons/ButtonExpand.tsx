"use client";

import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SmartLink from "@/components/kit/SmartLink";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ButtonExpandVariant = "primary" | "secondary" | "nav" | "deep" | "glass";
type ButtonExpandSize = "sm" | "md" | "lg";

interface ButtonExpandProps {
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: ButtonExpandVariant;
  size?: ButtonExpandSize;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const SIZE_STYLES: Record<
  ButtonExpandSize,
  { root: string; circle: string; icon: string; layerInset: string; expandOffset: string }
> = {
  sm: {
    root: "min-h-[2.375rem] gap-2.5 pl-4 pr-0.5 py-0.5 text-[0.875rem]",
    circle: "size-8",
    icon: "size-3.5",
    layerInset: "inset-0.5",
    expandOffset: "translate-x-[calc(100%-2rem)]",
  },
  md: {
    root: "min-h-[3rem] gap-3 pl-5 pr-1 py-1 text-[length:var(--text-body)]",
    circle: "size-10",
    icon: "size-4",
    layerInset: "inset-1",
    expandOffset: "translate-x-[calc(100%-2.5rem)]",
  },
  lg: {
    root: "min-h-[3.5rem] gap-3.5 pl-6 pr-1 py-1 text-[length:var(--text-body-lg)]",
    circle: "size-12",
    icon: "size-[1.125rem]",
    layerInset: "inset-1",
    expandOffset: "translate-x-[calc(100%-3rem)]",
  },
};

const VARIANT_STYLES: Record<
  ButtonExpandVariant,
  { root: string; label: string; circle: string; arrow: string }
> = {
  primary: {
    root: "bg-primary text-primary-foreground",
    label: "text-primary-foreground group-hover:text-accent-foreground",
    circle: "bg-accent",
    arrow: "text-accent-foreground",
  },
  secondary: {
    root: "bg-muted text-foreground border border-border",
    label: "text-foreground group-hover:text-primary-foreground",
    circle: "bg-primary",
    arrow: "text-primary-foreground",
  },
  nav: {
    root: "bg-card text-card-foreground border border-border",
    label: "text-card-foreground group-hover:text-primary-foreground",
    circle: "bg-primary",
    arrow: "text-primary-foreground",
  },
  deep: {
    root: "bg-accent text-accent-foreground",
    label: "text-accent-foreground group-hover:text-deep",
    circle: "bg-deep-foreground",
    arrow: "text-deep",
  },
  glass: {
    root: "bg-white/14 text-white border border-white/25 backdrop-blur-sm",
    label: "text-white group-hover:text-deep",
    circle: "bg-white",
    arrow: "text-deep",
  },
};

export default function ButtonExpand({
  text,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
}: ButtonExpandProps) {
  const s = SIZE_STYLES[size];
  const v = VARIANT_STYLES[variant];

  const classes = cn(
    "group relative isolate inline-flex min-w-0 max-w-full cursor-pointer items-center justify-between overflow-hidden rounded-full font-medium leading-none whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]",
    s.root,
    v.root,
    className,
  );

  const inner = (
    <>
      <span
        className={cn(
          "relative z-10 flex-1 truncate text-left transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          v.label,
        )}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 flex shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45",
          s.circle,
          v.arrow,
        )}
      >
        <ArrowUpRight className={s.icon} strokeWidth={1.85} />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-0 overflow-hidden rounded-full",
          s.layerInset,
        )}
      >
        <span
          className={cn(
            "block h-full w-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0",
            s.expandOffset,
            v.circle,
          )}
        />
      </span>
    </>
  );

  if (href) {
    return (
      <SmartLink href={href} onClick={onClick} className={classes}>
        {inner}
      </SmartLink>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

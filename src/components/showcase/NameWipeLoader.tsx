"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name, onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      gsap
        .timeline({ delay: 0.3, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0)
        .fromTo("[data-name]", { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 0.45)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-name]", { yPercent: -110, duration: 0.7 }, "+=0.5")
        .to("[data-panel]", { yPercent: -100, duration: 1 }, "<0.15");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip", className)}>
      <div data-cover className="absolute inset-0 bg-background" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-primary px-[var(--gutter)] text-primary-foreground">
        <div className="max-w-full overflow-hidden">
          <p
            data-name
            className="pb-[0.12em] text-center font-[family-name:var(--font-heading)] text-[clamp(2.5rem,11vw,10rem)] font-semibold leading-none tracking-[-0.05em]"
          >
            {name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;

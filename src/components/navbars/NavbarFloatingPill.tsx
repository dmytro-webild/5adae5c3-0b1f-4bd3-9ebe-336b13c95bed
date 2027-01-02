"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import SmartLink from "@/components/kit/SmartLink";

type NavItem = { name: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  introDelay?: number;
  fullBleedDark?: boolean;
}

const variantSpring = { type: "spring", bounce: 0, duration: 0.4 } as const;

const NavbarFloatingPill = ({ brand, logoSrc, navItems, cta, menuText = "Menu", closeText = "Close", introDelay = 0, fullBleedDark = false }: NavbarFloatingPillProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const solid = scrolled || open;

  return (
    <motion.nav
      aria-label="Main"
      initial={reduce || fullBleedDark ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={fullBleedDark ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: introDelay }}
      className={fullBleedDark ? "relative z-[60] w-full" : "fixed inset-x-0 top-0 z-[60] w-full"}
    >
      <div
        className={
          fullBleedDark
            ? "relative w-full border-b border-deep-foreground/10 bg-deep text-deep-foreground"
            : `relative w-full border-b transition-colors duration-300 ${
                solid
                  ? "border-border bg-[color-mix(in_srgb,var(--background)_94%,transparent)] text-foreground backdrop-blur-md"
                  : "border-border/70 bg-background/90 text-foreground backdrop-blur-sm"
              }`
        }
      >
        <div
          className={
            fullBleedDark
              ? "flex h-[3.75rem] w-full items-center justify-between gap-[var(--gap)] px-4 sm:px-5"
              : "mx-auto flex h-[4rem] w-[var(--container)] items-center justify-between gap-[var(--gap)]"
          }
        >
          <SmartLink href="/" aria-label={brand} className="flex min-h-[44px] min-w-0 shrink-0 items-center">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[2rem] w-auto max-w-[40vw] object-contain" />
            ) : (
              <p className="truncate font-[family-name:var(--font-heading)] text-[1.125rem] font-semibold leading-none tracking-[-0.03em] pb-[0.1em] -mb-[0.1em]">
                {brand}
              </p>
            )}
          </SmartLink>

          <div className="hidden min-w-0 items-center gap-[clamp(1.25rem,2.4vw,2.25rem)] lg:flex">
            {navItems.map((item, i) => (
              <SmartLink
                key={`${i}-${item.name}`}
                href={item.href}
                className={
                  fullBleedDark
                    ? "whitespace-nowrap text-[length:var(--text-small)] font-medium leading-none text-deep-foreground/75 transition-colors duration-200 hover:text-deep-foreground"
                    : "whitespace-nowrap text-[length:var(--text-small)] font-medium leading-none text-muted-foreground transition-colors duration-200 hover:text-foreground"
                }
              >
                {item.name}
              </SmartLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {cta && (
              <div className="hidden lg:inline-flex">
                <ButtonExpand
                  text={cta.text}
                  href={cta.href}
                  variant={fullBleedDark ? "deep" : "primary"}
                  size="sm"
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              className={
                fullBleedDark
                  ? "relative flex size-[40px] items-center justify-center rounded-lg border border-deep-foreground/15 text-deep-foreground lg:hidden"
                  : "relative flex size-[40px] items-center justify-center rounded-lg border border-border bg-muted text-foreground lg:hidden"
              }
            >
              <div aria-hidden="true" className="relative h-[8px] w-[18px]">
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={menuText}
              data-lenis-prevent
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : variantSpring}
              className={
                fullBleedDark
                  ? "overflow-hidden border-t border-deep-foreground/10 bg-deep text-deep-foreground lg:hidden"
                  : "overflow-hidden border-t border-border bg-background text-foreground lg:hidden"
              }
            >
              <div className="mx-auto flex max-h-[calc(100svh-5rem)] w-[var(--container)] flex-col gap-5 overflow-y-auto py-5">
                <div className="flex flex-col divide-y divide-border/60">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={`${i}-${item.name}`}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.03 + i * 0.03 }}
                    >
                      <SmartLink
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block py-3 text-[1rem] font-medium leading-snug"
                      >
                        {item.name}
                      </SmartLink>
                    </motion.div>
                  ))}
                </div>
                {cta && (
                  <ButtonExpand
                    text={cta.text}
                    href={cta.href}
                    variant={fullBleedDark ? "deep" : "primary"}
                    size="md"
                    onClick={() => setOpen(false)}
                    className="self-start"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarFloatingPill;

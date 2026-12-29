import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Search, Sparkles, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  LANGUAGE_CATEGORIES,
  LANGUAGE_MAP,
  LANGUAGES,
  type LanguageCategory,
  type LanguageId,
} from "./languages";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LanguagePickerProps = {
  value: LanguageId;
  onChange: (lang: LanguageId) => void;
};

const LanguagePicker = ({ value, onChange }: LanguagePickerProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<LanguageCategory | "All">("All");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = LANGUAGE_MAP[value];

  useEffect(() => {
    if (!open) return;
    const focusId = window.setTimeout(() => searchRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.clearTimeout(focusId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANGUAGES.filter((lang) => {
      const catMatch = activeCategory === "All" || lang.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        lang.label.toLowerCase().includes(q) ||
        lang.short.toLowerCase().includes(q) ||
        lang.ext.toLowerCase().includes(q) ||
        lang.category.toLowerCase().includes(q) ||
        lang.description.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const handleSelect = (id: LanguageId) => {
    onChange(id);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 rounded-[0.75rem] border border-deep-foreground/15 bg-deep-foreground/8 px-3 py-1.5 text-[length:var(--text-small)] text-deep-foreground transition-colors duration-200 hover:bg-deep-foreground/14",
          open && "border-accent/60 bg-deep-foreground/14",
        )}
      >
        <span
          className={cn(
            "inline-flex h-5 min-w-[1.6rem] items-center justify-center rounded-[0.375rem] bg-black/35 px-1 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.6875rem] font-semibold",
            selected.accentClass,
          )}
        >
          {selected.badge}
        </span>
        <span className="font-medium">{selected.label}</span>
        <span className="hidden rounded-full bg-deep-foreground/10 px-2 py-0.5 text-[length:0.6875rem] text-deep-foreground/70 sm:inline">
          {selected.runtimeLabel}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 text-deep-foreground/60 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Choose a programming language"
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-[calc(100%+0.5rem)] z-50 w-[min(calc(100vw-1.5rem),36rem)] overflow-hidden rounded-[1rem] border border-deep-foreground/15 bg-deep p-3 shadow-[0_2rem_4rem_-1rem_rgba(0,0,0,0.65)] sm:left-auto sm:right-0"
          >
            {/* Search & Close */}
            <div className="flex items-center gap-2 rounded-[0.75rem] border border-deep-foreground/12 bg-black/30 px-3 py-2">
              <Search aria-hidden="true" className="size-4 shrink-0 text-deep-foreground/45" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search JavaScript, Python, Java, C++, Rust, Go, SQL..."
                className="w-full bg-transparent text-[length:var(--text-small)] text-deep-foreground placeholder:text-deep-foreground/40 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="cursor-pointer rounded p-0.5 text-deep-foreground/50 hover:text-deep-foreground"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>

            {/* Category filter pills */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {(["All", ...LANGUAGE_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-[length:0.6875rem] font-medium transition-colors duration-150",
                    activeCategory === cat
                      ? "bg-accent text-accent-foreground"
                      : "bg-deep-foreground/8 text-deep-foreground/65 hover:text-deep-foreground",
                  )}
                >
                  {cat}
                </button>
              ))}
              <span className="ml-auto text-[length:0.6875rem] text-deep-foreground/45">
                {LANGUAGES.length} languages
              </span>
            </div>

            {/* Language grid */}
            <div
              data-lenis-prevent
              className="mt-3 grid max-h-[20rem] grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2"
            >
              {filtered.map((lang) => {
                const isSelected = lang.id === value;
                const isLive = lang.runtime !== "editor-only";
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(lang.id)}
                    className={cn(
                      "group flex w-full cursor-pointer items-start gap-2.5 rounded-[0.75rem] border p-2.5 text-left transition-colors duration-150",
                      isSelected
                        ? "border-accent/60 bg-accent/15 text-deep-foreground"
                        : "border-transparent bg-deep-foreground/5 text-deep-foreground/80 hover:border-deep-foreground/15 hover:bg-deep-foreground/10",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-7 min-w-[2.1rem] shrink-0 items-center justify-center rounded-[0.5rem] bg-black/40 px-1.5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.6875rem] font-semibold",
                        lang.accentClass,
                      )}
                    >
                      {lang.badge}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[length:var(--text-small)] font-medium text-deep-foreground">
                          {lang.label}
                        </span>
                        {isSelected ? (
                          <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                        ) : isLive ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[length:0.625rem] font-medium text-emerald-300">
                            <Sparkles aria-hidden="true" className="size-2.5" />
                            {lang.runtimeLabel}
                          </span>
                        ) : (
                          <span className="shrink-0 text-[length:0.625rem] text-deep-foreground/40">
                            {lang.versionLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[length:0.6875rem] text-deep-foreground/50">
                        {lang.fileName} · {lang.category}
                      </p>
                    </div>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="col-span-full rounded-[0.75rem] bg-deep-foreground/5 px-4 py-6 text-center text-[length:var(--text-small)] text-deep-foreground/55">
                  No matching languages for &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguagePicker;

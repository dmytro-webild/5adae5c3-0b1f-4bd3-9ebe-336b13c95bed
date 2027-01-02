import {
  CalendarCheck,
  Check,
  Code2,
  Compass,
  FileText,
  Radar,
  Target,
  type LucideIcon,
} from "lucide-react";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Reveal from "@/components/kit/Reveal";

export type ModuleIcon = "code-2" | "file-text" | "target" | "compass" | "calendar" | "radar";

export type ModuleItem = {
  icon: ModuleIcon;
  title: string;
  eyebrow: string;
  description: string;
  points: string[];
  href: string;
  ctaLabel: string;
  featured?: boolean;
  tone: "dark" | "blue" | "teal" | "indigo" | "amber" | "rose";
};

type CorporateModulesProps = {
  tag: string;
  title: string;
  description: string;
  items: ModuleItem[];
};

const ICON_MAP: Record<ModuleIcon, LucideIcon> = {
  "code-2": Code2,
  "file-text": FileText,
  target: Target,
  compass: Compass,
  calendar: CalendarCheck,
  radar: Radar,
};

const CARD_TONE: Record<
  ModuleItem["tone"],
  {
    wrapper: string;
    eyebrow: string;
    icon: string;
    title: string;
    desc: string;
    point: string;
    check: string;
    button: "primary" | "secondary" | "deep" | "glass";
  }
> = {
  dark: {
    wrapper: "bg-[linear-gradient(135deg,#0b1120_0%,#1e3a8a_100%)] text-white border-white/10",
    eyebrow: "bg-cyan-400/15 text-cyan-200",
    icon: "bg-white/12 text-cyan-300 border border-white/15",
    title: "text-white",
    desc: "text-white/80",
    point: "text-white/90",
    check: "bg-emerald-400/20 text-emerald-300",
    button: "deep",
  },
  blue: {
    wrapper: "bg-[linear-gradient(135deg,#2563eb_0%,#4f46e5_100%)] text-white border-indigo-300/30",
    eyebrow: "bg-white/18 text-white",
    icon: "bg-white/16 text-white border border-white/20",
    title: "text-white",
    desc: "text-white/85",
    point: "text-white/95",
    check: "bg-white/20 text-white",
    button: "glass",
  },
  teal: {
    wrapper: "bg-[color-mix(in_srgb,var(--accent-teal)_7%,var(--muted))] text-foreground border-[color-mix(in_srgb,var(--accent-teal)_25%,var(--border))]",
    eyebrow: "bg-[color-mix(in_srgb,var(--accent-teal)_14%,transparent)] text-[var(--accent-teal)]",
    icon: "bg-[var(--accent-teal)] text-white",
    title: "text-foreground",
    desc: "text-muted-foreground",
    point: "text-foreground",
    check: "bg-[color-mix(in_srgb,var(--accent-teal)_14%,transparent)] text-[var(--accent-teal)]",
    button: "primary",
  },
  indigo: {
    wrapper: "bg-[color-mix(in_srgb,var(--accent-indigo)_7%,var(--muted))] text-foreground border-[color-mix(in_srgb,var(--accent-indigo)_25%,var(--border))]",
    eyebrow: "bg-[color-mix(in_srgb,var(--accent-indigo)_14%,transparent)] text-[var(--accent-indigo)]",
    icon: "bg-[var(--accent-indigo)] text-white",
    title: "text-foreground",
    desc: "text-muted-foreground",
    point: "text-foreground",
    check: "bg-[color-mix(in_srgb,var(--accent-indigo)_14%,transparent)] text-[var(--accent-indigo)]",
    button: "primary",
  },
  amber: {
    wrapper: "bg-[color-mix(in_srgb,var(--accent-amber)_8%,var(--muted))] text-foreground border-[color-mix(in_srgb,var(--accent-amber)_26%,var(--border))]",
    eyebrow: "bg-[color-mix(in_srgb,var(--accent-amber)_15%,transparent)] text-[var(--accent-amber)]",
    icon: "bg-[var(--accent-amber)] text-white",
    title: "text-foreground",
    desc: "text-muted-foreground",
    point: "text-foreground",
    check: "bg-[color-mix(in_srgb,var(--accent-amber)_16%,transparent)] text-[var(--accent-amber)]",
    button: "primary",
  },
  rose: {
    wrapper: "bg-[color-mix(in_srgb,var(--accent-rose)_7%,var(--muted))] text-foreground border-[color-mix(in_srgb,var(--accent-rose)_24%,var(--border))]",
    eyebrow: "bg-[color-mix(in_srgb,var(--accent-rose)_14%,transparent)] text-[var(--accent-rose)]",
    icon: "bg-[var(--accent-rose)] text-white",
    title: "text-foreground",
    desc: "text-muted-foreground",
    point: "text-foreground",
    check: "bg-[color-mix(in_srgb,var(--accent-rose)_14%,transparent)] text-[var(--accent-rose)]",
    button: "primary",
  },
};

export default function CorporateModules({
  tag,
  title,
  description,
  items,
}: CorporateModulesProps) {
  return (
    <section
      aria-label={title}
      className="relative bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center">
          <Reveal
            as="p"
            className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent-rose)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent-rose)]"
          >
            {tag}
          </Reveal>
          <Reveal
            as="h2"
            delay={0.05}
            className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground"
          >
            {title}
          </Reveal>
          <Reveal
            as="p"
            delay={0.1}
            className="mx-auto mt-4 max-w-[36rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </Reveal>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            const style = CARD_TONE[item.tone];
            return (
              <Reveal
                key={item.title}
                delay={0.06 * (index % 3)}
                className="flex"
              >
                <div
                  className={`relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border p-6 shadow-[0_1rem_2.5rem_-1.75rem_color-mix(in_srgb,var(--deep)_24%,transparent)] sm:p-7 ${style.wrapper}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${style.icon}`}>
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.85} />
                    </div>
                    <span className={`rounded-full px-3 py-1 text-[0.75rem] font-semibold ${style.eyebrow}`}>
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className={`mt-5 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.2] tracking-[-0.025em] ${style.title}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2.5 max-w-[36rem] text-pretty text-[length:var(--text-body)] leading-[1.6] ${style.desc}`}>
                    {item.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 pb-7">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${style.check}`}>
                          <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                        </span>
                        <span className={`text-[length:var(--text-small)] font-medium leading-[1.45] ${style.point}`}>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <ButtonExpand
                      text={item.ctaLabel}
                      href={item.href}
                      variant={style.button}
                      size="sm"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

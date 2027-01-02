import { useState } from "react";
import {
  Blocks,
  Calculator,
  Code2,
  Database,
  Globe,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Reveal from "@/components/kit/Reveal";

export type TrackCategory = "coding" | "career";
export type TrackIcon = "code-2" | "blocks" | "globe" | "database" | "calculator" | "speech";
export type TrackTone = "blue" | "indigo" | "teal" | "emerald" | "amber" | "rose";

export type TrackItem = {
  category: TrackCategory;
  icon: TrackIcon;
  tone: TrackTone;
  tag: string;
  title: string;
  description: string;
  topics: string[];
  level: string;
  href: string;
  ctaLabel: string;
};

type CorporateTracksProps = {
  tag: string;
  title: string;
  description: string;
  items: TrackItem[];
};

const ICON_MAP: Record<TrackIcon, LucideIcon> = {
  "code-2": Code2,
  blocks: Blocks,
  globe: Globe,
  database: Database,
  calculator: Calculator,
  speech: MessageSquareText,
};

const TONE_MAP: Record<
  TrackTone,
  { strip: string; iconBg: string; badge: string; chip: string; border: string }
> = {
  blue: {
    strip: "bg-[linear-gradient(90deg,#2563eb,#0ea5e9)]",
    iconBg: "bg-[linear-gradient(135deg,#2563eb,#0ea5e9)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]",
    chip: "border-[color-mix(in_srgb,var(--accent)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent)_6%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent)_50%,transparent)]",
  },
  indigo: {
    strip: "bg-[linear-gradient(90deg,#4f46e5,#7c3aed)]",
    iconBg: "bg-[linear-gradient(135deg,#4f46e5,#7c3aed)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent-indigo)_12%,transparent)] text-[var(--accent-indigo)]",
    chip: "border-[color-mix(in_srgb,var(--accent-indigo)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent-indigo)_6%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent-indigo)_50%,transparent)]",
  },
  teal: {
    strip: "bg-[linear-gradient(90deg,#0d9488,#06b6d4)]",
    iconBg: "bg-[linear-gradient(135deg,#0d9488,#06b6d4)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent-teal)_12%,transparent)] text-[var(--accent-teal)]",
    chip: "border-[color-mix(in_srgb,var(--accent-teal)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent-teal)_6%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent-teal)_50%,transparent)]",
  },
  emerald: {
    strip: "bg-[linear-gradient(90deg,#059669,#10b981)]",
    iconBg: "bg-[linear-gradient(135deg,#059669,#10b981)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent-emerald)_12%,transparent)] text-[var(--accent-emerald)]",
    chip: "border-[color-mix(in_srgb,var(--accent-emerald)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent-emerald)_6%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent-emerald)_50%,transparent)]",
  },
  amber: {
    strip: "bg-[linear-gradient(90deg,#d97706,#f59e0b)]",
    iconBg: "bg-[linear-gradient(135deg,#d97706,#f59e0b)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent-amber)_12%,transparent)] text-[var(--accent-amber)]",
    chip: "border-[color-mix(in_srgb,var(--accent-amber)_24%,transparent)] bg-[color-mix(in_srgb,var(--accent-amber)_7%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent-amber)_50%,transparent)]",
  },
  rose: {
    strip: "bg-[linear-gradient(90deg,#e11d48,#f43f5e)]",
    iconBg: "bg-[linear-gradient(135deg,#e11d48,#f43f5e)] text-white",
    badge: "bg-[color-mix(in_srgb,var(--accent-rose)_12%,transparent)] text-[var(--accent-rose)]",
    chip: "border-[color-mix(in_srgb,var(--accent-rose)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent-rose)_6%,var(--background))] text-foreground",
    border: "hover:border-[color-mix(in_srgb,var(--accent-rose)_50%,transparent)]",
  },
};

const FILTERS: { id: "all" | TrackCategory; label: string }[] = [
  { id: "all", label: "All Tracks" },
  { id: "coding", label: "Coding & Tech" },
  { id: "career", label: "Aptitude & Career" },
];

export default function CorporateTracks({
  tag,
  title,
  description,
  items,
}: CorporateTracksProps) {
  const [filter, setFilter] = useState<"all" | TrackCategory>("all");

  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <section
      aria-label={title}
      className="relative border-b border-border bg-[linear-gradient(180deg,var(--background)_0%,color-mix(in_srgb,var(--card)_45%,var(--background))_100%)] py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <Reveal
              as="p"
              className="inline-flex rounded-full bg-[color-mix(in_srgb,var(--accent-amber)_12%,transparent)] px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.08em] text-[var(--accent-amber)]"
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
              className="mt-3 max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
            >
              {description}
            </Reveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter learning tracks"
            className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-border bg-muted p-1.5 shadow-[0_0.5rem_1.5rem_-1rem_color-mix(in_srgb,var(--deep)_18%,transparent)]"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[length:var(--text-small)] font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[linear-gradient(135deg,#2563eb,#4f46e5)] text-white shadow-sm"
                      : "text-muted-foreground hover:bg-background hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((track, index) => {
            const Icon = ICON_MAP[track.icon];
            const style = TONE_MAP[track.tone];
            return (
              <Reveal key={track.title} delay={0.04 * (index % 3)} className="flex">
                <article
                  className={`flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-muted shadow-[0_0.75rem_2rem_-1.5rem_color-mix(in_srgb,var(--deep)_16%,transparent)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 ${style.border}`}
                >
                  <div className={`h-1.5 w-full ${style.strip}`} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className={`flex size-11 items-center justify-center rounded-2xl shadow-sm ${style.iconBg}`}>
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.85} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${style.badge}`}>
                          {track.tag}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h3)*0.72)] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-pretty text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                      {track.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 pb-6">
                      {track.topics.map((topic) => (
                        <span
                          key={topic}
                          className={`rounded-full border px-2.5 py-1 text-[0.75rem] font-medium ${style.chip}`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-5">
                      <span className="text-[0.75rem] font-semibold text-muted-foreground">
                        {track.level}
                      </span>
                      <ButtonExpand
                        text={track.ctaLabel}
                        href={track.href}
                        variant="secondary"
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

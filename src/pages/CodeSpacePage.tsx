import { Code2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";
import CodeSpaceWorkbench from "@/components/codespace/CodeSpaceWorkbench";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import SmartLink from "@/components/kit/SmartLink";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function CodeSpacePage() {
  const reduce = useReducedMotion();

  return (
    <>
      <ScrollToneBackdrop />

      <div id="codespace-hero" data-section="codespace-hero">
        <WarpGradientBackground
          palette="glacier"
          variant="swell"
          colors={[
            "oklch(0.75 0.095 250)",
            "oklch(0.84 0.065 220)",
            "oklch(0.80 0.08 238)",
            "oklch(0.95 0.02 238)",
          ]}
          speed={0.8}
          pointerStrength={1.2}
          className="overflow-hidden"
        >
          <BeamsBackground className="absolute inset-0 -z-[5] text-accent" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-[2] bg-[radial-gradient(ellipse_75%_52%_at_50%_18%,color-mix(in_srgb,var(--background)_58%,transparent),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-[1] h-[22%] bg-linear-to-b from-transparent to-background"
          />

          <section
            aria-label="CodeSpace interactive editor"
            className="relative isolate pb-[calc(var(--section-space)*0.85)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground"
          >
            <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground"
              >
                <Code2 aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.75} />
                <p className="truncate text-[length:var(--text-label)] leading-[1.5]">
                  CodeSpace Workspace
                </p>
              </motion.div>

              <MakroTitle
                tag="h1"
                text="Code, Test, and Master Algorithms in Your Browser"
                immediate
                byLine
                delay={0.08}
                className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[16em] text-[length:var(--text-display)] leading-[1.2] tracking-[var(--heading-tracking)]"
              />

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.25 }}
                className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
              >
                Pick a practice challenge, edit code directly below, inspect hints, and run structured test cases with zero local setup.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.35 }}
                className="mt-[clamp(1.5rem,2.8vw,2.25rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1rem]"
              >
                <a href="#codespace-ide" className="btn-primary btn-lg">
                  Open Editor
                </a>
                <SmartLink href="/resume-builder" className="btn-secondary btn-lg bg-card">
                  Try Resume Builder
                </SmartLink>
              </motion.div>
            </div>

            <div id="codespace-ide" className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)] scroll-mt-24">
              <CodeSpaceWorkbench />
            </div>
          </section>
        </WarpGradientBackground>
      </div>

      <div id="codespace-tracks" data-section="codespace-tracks">
        <GalleryTiltCards
          tag="Focused Tracks"
          title="Structured Environments for Every Technical Interview"
          description="Move from core data structures to real frontend builds and architecture drills inside one consistent workspace."
          linkLabel="Explore Next Tool"
          items={[
            {
              title: "Algorithms & Data Structures",
              tag: "Core Prep",
              date: "Sample Track",
              description: "Guided problem ladders across arrays, trees, graphs, dynamic programming, and complexity analysis.",
              href: "#codespace-ide",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hacker-running-code-apartment-pc-monitors_482257-88591.jpg",
              imageAlt: "Close up of hacker running code in apartment on PC monitors",
            },
            {
              title: "Frontend UI Engineering",
              tag: "Browser Lab",
              date: "Sample Track",
              description: "Build accessible components, interactive layouts, and state-driven widgets with instant preview feedback.",
              href: "#codespace-ide",
              imageSrc: "https://img.b2bpic.net/free-photo/salesman-using-isolated-screen-laptop-present-car-addons-options_482257-118432.jpg",
              imageAlt: "Salesman using isolated screen laptop to present car addons options",
            },
            {
              title: "Resume & Job Alignment",
              tag: "Career Suite",
              date: "Ready Now",
              description: "Turn completed projects and interview prep into a clear, tailored resume ready for technical recruiters.",
              href: "/resume-builder",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-glasses-pen-placed-table_23-2147651018.jpg",
              imageAlt: "Laptop glasses and pen placed on table",
            },
          ]}
        />
      </div>

      <div id="codespace-faq" data-section="codespace-faq">
        <FaqTrayAccordion
          tag="CodeSpace Help"
          title="Questions About"
          highlight="CodeSpace"
          items={[
            {
              title: "Which languages run live in this preview?",
              description: "JavaScript runs directly inside your browser sandbox with real test assertions and console logs. TypeScript and Python show starter solutions and expected sample outputs so you can review syntax side by side.",
            },
            {
              title: "Are the practice exercises starter samples?",
              description: "Yes — the four exercises shown above are built-in starter samples covering common interview patterns. Your full curriculum problem bank can be connected here as you expand your courses.",
            },
            {
              title: "Can I keep study notes next to my code?",
              description: "Switch to the notes.md tab inside the editor to record your approach, complexity analysis, and edge cases while working on each exercise.",
            },
            {
              title: "Do I need to install anything locally?",
              description: "No local runtime or compiler setup is required. CodeSpace opens directly in the browser on desktop and tablet devices.",
            },
          ]}
          help={{
            label: "Career Tools",
            title: "Ready to polish your resume too?",
            description: "Pair your coding practice with our interactive Resume Builder and live job keyword checker.",
            cta: {
              text: "Open Resume Builder",
              href: "/resume-builder",
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg",
            imageAlt: "Support specialist smiling at office desk with laptop",
          }}
        />
      </div>

      <div id="codespace-cta" data-section="codespace-cta">
        <StatementDarkPanelBoard
          title="Build confidence before every technical interview"
          primaryCta={{
            text: "View Pricing Plans",
            href: "/#pricing",
          }}
          secondaryCta={{
            text: "Open Resume Builder",
            href: "/resume-builder",
          }}
          imageSrc="https://img.b2bpic.net/free-photo/code-editor-pc-display-used-build-applications-cozy-bright-living-room_482257-125360.jpg"
          imageAlt="Code editor on PC display used to build applications in cozy bright living room"
        />
      </div>
    </>
  );
}

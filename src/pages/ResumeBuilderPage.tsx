import { FileText } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";
import ResumeBuilderStudio from "@/components/resume/ResumeBuilderStudio";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import SmartLink from "@/components/kit/SmartLink";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ResumeBuilderPage() {
  const reduce = useReducedMotion();

  return (
    <>
      <ScrollToneBackdrop />

      <div id="resume-hero" data-section="resume-hero">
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
          className="overflow-hidden print:overflow-visible print:bg-white"
        >
          <BeamsBackground className="no-print absolute inset-0 -z-[5] text-accent" />
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 -z-[2] bg-[radial-gradient(ellipse_75%_52%_at_50%_18%,color-mix(in_srgb,var(--background)_58%,transparent),transparent)]"
          />
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-x-0 bottom-0 -z-[1] h-[22%] bg-linear-to-b from-transparent to-background"
          />

          <section
            aria-label="Resume Builder studio"
            className="relative isolate pb-[calc(var(--section-space)*0.85)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground print:m-0 print:p-0"
          >
            <div className="no-print mx-auto flex w-[var(--container)] flex-col items-center text-center">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground"
              >
                <FileText aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.75} />
                <p className="truncate text-[length:var(--text-label)] leading-[1.5]">
                  Career Placement Suite
                </p>
              </motion.div>

              <MakroTitle
                tag="h1"
                text="Craft a Recruiter-Ready Tech Resume in Minutes"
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
                Edit every section with live preview, switch clean layouts, match keywords against target job descriptions, and print straight to PDF.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.35 }}
                className="mt-[clamp(1.5rem,2.8vw,2.25rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1rem]"
              >
                <a href="#resume-studio" className="btn-primary btn-lg">
                  Start Editing
                </a>
                <SmartLink href="/codespace" className="btn-secondary btn-lg bg-card">
                  Open CodeSpace
                </SmartLink>
              </motion.div>
            </div>

            <div id="resume-studio" className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)] scroll-mt-24 print:m-0 print:w-full print:max-w-none">
              <ResumeBuilderStudio />
            </div>
          </section>
        </WarpGradientBackground>
      </div>

      <div id="resume-highlights" data-section="resume-highlights" className="no-print">
        <GalleryTiltCards
          tag="Built For Hiring"
          title="Everything You Need to Move From Draft to Offer"
          description="Keep your technical skills, measurable impact, and target roles aligned across every application."
          linkLabel="Learn More"
          items={[
            {
              title: "Instant Keyword Alignment",
              tag: "Job Match",
              date: "Interactive Tool",
              description: "Paste any job description to compare required skills against your resume and add missing terms in one click.",
              href: "#resume-studio",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-person-working-alternative-energy_23-2149311503.jpg",
              imageAlt: "Close up on person working on alternative energy",
            },
            {
              title: "Live Readiness Checklist",
              tag: "Quality Check",
              date: "Real-Time",
              description: "Spot missing contact details, short summaries, or unquantified bullet points before exporting your PDF.",
              href: "#resume-studio",
              imageSrc: "https://img.b2bpic.net/free-photo/spiral-notepad-pen-paper-clip-alarm-clock-eyeglasses-laptop-with-lily-valley-bouquet-blue-business-desk_23-2148178671.jpg",
              imageAlt: "Spiral notepad,pen,paper clip,alarm clock,eyeglasses on laptop with lily of the valley bouquet on blue business desk",
            },
            {
              title: "Practice Coding Rounds",
              tag: "CodeSpace",
              date: "Next Step",
              description: "Once your resume is ready, jump straight into interactive coding exercises tailored for technical screens.",
              href: "/codespace",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-freelancing-developer-home-office-doing-coding-computer_482257-83067.jpg",
              imageAlt: "Smiling freelancing developer in home office doing coding on computer",
            },
          ]}
        />
      </div>

      <div id="resume-faq" data-section="resume-faq" className="no-print">
        <FaqTrayAccordion
          tag="Resume Help"
          title="Questions About the"
          highlight="Resume Builder"
          items={[
            {
              title: "How do I download my resume as a PDF?",
              description: "Click the Print / PDF button in the editor bar and select 'Save as PDF' as your destination. Only the formatted resume sheet will be included.",
            },
            {
              title: "Are the pre-filled details real or placeholders?",
              description: "The initial profile, experience bullets, education, and sample job description are placeholder content so you can test every feature immediately. Replace them with your own details before exporting.",
            },
            {
              title: "How does the Job Match checker calculate alignment?",
              description: "It scans the pasted job description for key technical and role terms, then checks which ones already appear anywhere in your summary, experience, projects, or skills.",
            },
            {
              title: "Can I change the layout without retyping anything?",
              description: "Yes — switch between Modern, Compact, and Executive layouts at any time and your live preview updates immediately.",
            },
          ]}
          help={{
            label: "Hands-On Prep",
            title: "Pair your resume with coding practice",
            description: "Jump into CodeSpace to practice interview algorithms, test your logic, and track study notes.",
            cta: {
              text: "Launch CodeSpace",
              href: "/codespace",
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg?_wi=2",
            imageAlt: "Support specialist smiling at office desk with laptop",
          }}
        />
      </div>

      <div id="resume-cta" data-section="resume-cta" className="no-print">
        <StatementDarkPanelBoard
          title="Turn your projects into interviews"
          primaryCta={{
            text: "View Pricing Plans",
            href: "/#pricing",
          }}
          secondaryCta={{
            text: "Explore CodeSpace",
            href: "/codespace",
          }}
          imageSrc="https://img.b2bpic.net/free-photo/code-editor-pc-display-used-build-applications-cozy-bright-living-room_482257-125360.jpg?_wi=2"
          imageAlt="Code editor on PC display used to build applications in cozy bright living room"
        />
      </div>
    </>
  );
}

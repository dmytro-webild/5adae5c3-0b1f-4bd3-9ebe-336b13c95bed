import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";
import InteractiveDotsBackground from "@/components/library/osmo/hover/InteractiveDotsBackground";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";

const HERO_PARTICLE_WORDS = ["GrowthMind", "CodeSpace", "Community", "Mentorship"];

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <NameWipeLoader name="GrowthMind" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <WarpGradientBackground
          palette="glacier"
          variant="swell"
          colors={[
            "oklch(0.75 0.095 250)",
            "oklch(0.84 0.065 220)",
            "oklch(0.80 0.08 238)",
            "oklch(0.95 0.02 238)"
          ]}
          speed={0.9}
          pointerStrength={1.5}
          className="overflow-hidden"
        >
          <BeamsBackground className="absolute inset-0 -z-[5] text-accent" />
          <InteractiveDotsBackground
            gap="1.5em"
            dotSize="0.16em"
            colorInactive="color-mix(in srgb, var(--foreground) 18%, transparent)"
            colorActive="color-mix(in srgb, var(--accent) 90%, transparent)"
            dotMaxScale={2}
            pressScale={1.35}
            hoverRadius={10}
            className="-z-[3]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-[2] bg-[radial-gradient(ellipse_70%_48%_at_50%_20%,color-mix(in_srgb,var(--background)_52%,transparent),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-[1] h-[22%] bg-linear-to-b from-transparent to-background"
          />
          <HeroBoardFrame
            className="bg-transparent"
            tag="Elevate Your Career"
            title="Master Your Future with GrowthMind"
            particleWord="GrowthMind"
            particleWords={HERO_PARTICLE_WORDS}
            description="Unlock your potential through professional-grade coding workspaces, AI-driven career tools, and a global learning community."
            primaryButton={{
              text: "Get Started",
              href: "#pricing"
            }}
            imageSrc="https://img.b2bpic.net/free-photo/software-programming-web-development-concept_53876-176752.jpg"
            imageAlt="computer screen showing code"
            introDelay={1.9}
            kpis={[
              {
                label: "Active Learners",
                value: "25,000+",
                delta: "+24%",
                trend: [
                  10,
                  14,
                  18,
                  22,
                  25
                ]
              },
              {
                label: "Courses Completed",
                value: "15,000+",
                delta: "+18%"
              },
              {
                label: "Practice Questions",
                value: "50,000+",
                trend: [
                  30,
                  35,
                  40,
                  45,
                  50
                ]
              }
            ]}
          />
        </WarpGradientBackground>
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Explore Workspace"
          title="Explore Dedicated Specialized Learning Environments"
          items={[
            {
              title: "Interactive CodeSpace Editor",
              tag: "Workspace",
              date: "2026 Edition",
              description: "Practice coding algorithms with structured environments and smart syntax tools.",
              href: "/codespace",
              imageSrc: "https://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757399.jpg",
              imageAlt: "View of computer monitor display"
            },
            {
              title: "Career Placement Suite",
              tag: "Career Prep",
              date: "2026 Edition",
              description: "Optimize your resume and practice technical interview questions with instant automated feedback.",
              href: "/resume-builder",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-high-end-workspace-with-advanced-tech-tools-enhancing-productivity_482257-119752.jpg",
              imageAlt: "empty high end office workspace"
            },
            {
              title: "Collaborative Study Hub",
              tag: "Community",
              date: "2026 Edition",
              description: "Connect with peer learners, share projects, and tackle complex challenges together.",
              href: "#customers",
              imageSrc: "https://img.b2bpic.net/free-photo/two-female-students-lesbians-having-fun-coffee-break-cafe_273609-9467.jpg",
              imageAlt: "Two female students or lesbians having fun during coffee break at cafe"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ExpandingQuoteCards" data-webild-section-id="ExpandingQuoteCards-1" data-section="product" data-tone="card">
        <ExpandingQuoteCards
          items={[
            {
              tag: "CodeSpace",
              icon: "code-2",
              title: "Browser Code Workspaces",
              description: "Build software and run web projects directly in your browser with real-time feedback and structured exercise files.",
              note: "Multi-language code environment",
              imageSrc: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg",
              imageAlt: "Programming background with html"
            },
            {
              tag: "Practice Prep",
              icon: "target",
              title: "Curated Problem Sets",
              description: "Master algorithms, system design, and quantitative aptitude with instant solutions and detailed analytical explanations.",
              note: "50,000+ practice questions available",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-looking-computer-monitor-with-charts-analyzing-statistics-information-data-create-project-report-doing-financial-research-pc-screen-with-network-presentation_482257-46960.jpg",
              imageAlt: "Young businessman looking at computer monitor with charts, analyzing statistics information and data to create project report, doing financial research. Pc screen with network presentation."
            },
            {
              tag: "Career Radar",
              icon: "briefcase",
              title: "Resume and Job Radar",
              description: "Scan your resume against technical job descriptions and track active hiring signals from leading technology companies.",
              note: "Automated feedback for job applications",
              imageSrc: "https://img.b2bpic.net/free-photo/two-coworkers-planning-new-strategy-analyzing-online-company-information-startup-office-business-partners-collaborating-analytics-presentation-using-laptop-papers_482257-75252.jpg",
              imageAlt: "Two coworkers planning new strategy and analyzing online company information in startup office Business partners collaborating on analytics presentation using laptop and papers"
            },
            {
              tag: "AI Tutoring",
              icon: "sparkles",
              title: "Structured Daily Guidance",
              description: "Receive personalized learning schedules and practice spoken technical communication with dedicated AI speech coaches.",
              note: "Adaptive paths for every skill level",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-sending-email-her-tablet_1157-434.jpg",
              imageAlt: "Woman sending an email on her tablet"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Student Stories"
          title="Join Thousands of Successful Learners"
          items={[
            {
              company: "CodeSpace Prep",
              quote: "The CodeSpace environment is a game changer for interview prep.",
              name: "Alex R.",
              role: "Software Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-young-handsome-programmer-analyzing-software-codes-computer-screens-while-working-from-home_662251-1019.jpg",
              imageAlt: "Thoughtful young handsome programmer analyzing software codes on computer screens while working from home",
              stats: [
                {
                  label: "Interview Success",
                  value: "100%"
                }
              ]
            },
            {
              company: "Career Shift",
              quote: "I landed my dream job thanks to the resume builder and mock tests.",
              name: "Sarah C.",
              role: "Product Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/good-presentation-product-is-key_329181-11499.jpg",
              imageAlt: "Good presentation of the product is the key",
              stats: [
                {
                  label: "Role Placement",
                  value: "Tech Lead"
                }
              ]
            },
            {
              company: "Data Community",
              quote: "The community support is second to none. Truly helpful people.",
              name: "Marcus V.",
              role: "Data Analyst",
              imageSrc: "https://img.b2bpic.net/free-photo/male-analyst-examining-monthly-budget-expenses-provide-strategic-advice_482257-121791.jpg",
              imageAlt: "Male analyst examining monthly budget and expenses to provide strategic advice",
              stats: [
                {
                  label: "Questions Answered",
                  value: "50,000+"
                }
              ]
            },
            {
              company: "Aptitude Prep",
              quote: "Comprehensive aptitude materials kept me motivated throughout my exams.",
              name: "Priya S.",
              role: "Student",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-using-laptop-computer-smart-phone-beautiful-student-girl-working-laptop-outdoor_1328-650.jpg",
              imageAlt: "Young woman using laptop computer and smart phone. Beautiful student girl working on laptop outdoor",
              stats: [
                {
                  label: "Exam Score",
                  value: "Top 1%"
                }
              ]
            },
            {
              company: "GrowthMind Alum",
              quote: "Finally, a platform that understands what developers really need.",
              name: "A client",
              role: "Engineering Grad",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiling-male-engineer-sitting-his-working-place-job-business-contractor-agenda-corporate-builder-property-plan-documents_140725-155606.jpg",
              imageAlt: "Front view smiling male engineer sitting behind his working place job business contractor agenda corporate builder property plan documents",
              stats: [
                {
                  label: "Courses Completed",
                  value: "15,000+"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Help Center"
          title="Frequently Asked"
          highlight="Questions"
          items={[
            {
              title: "Is GrowthMind free?",
              description: "We offer both free resources and a premium subscription for advanced tools."
            },
            {
              title: "How does CodeSpace work?",
              description: "It provides a web-based IDE configured for various programming languages."
            },
            {
              title: "Can I use the Resume Builder offline?",
              description: "The builder requires an internet connection to sync your progress."
            },
            {
              title: "What is included in the practice question sets?",
              description: "You get access to over 50,000 practice questions covering data structures, algorithms, system design, and aptitude tests."
            },
            {
              title: "How does the English Tutor feature work?",
              description: "It offers interactive speech practice, vocabulary exercises, and instant feedback to improve professional communication."
            }
          ]}
          help={{
            label: "Support Team",
            title: "Still have questions?",
            description: "Chloe Bennett from support answers within an hour on working days.",
            cta: {
              text: "Talk to us",
              href: "#statement-dark-panel-board-1"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg?_wi=1",
            imageAlt: "Portrait of young office worker woman sitting at office desk using laptop computer looking at camera smiling cheerfully working in bright office"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Ready to master your future?"
          primaryCta={{
            text: "Get Started",
            href: "#pricing"
          }}
          secondaryCta={{
            text: "Contact Support",
            href: "#"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/code-editor-pc-display-used-build-applications-cozy-bright-living-room_482257-125360.jpg?_wi=1"
          imageAlt="Code editor on PC display used to build applications in cozy bright living room"
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Pricing Plans"
          title="Flexible plans for"
          highlight="every goal"
          description="Choose the right tier to accelerate your software engineering and tech career."
          items={[
            {
              name: "Starter",
              description: "Essential practice questions and tutorials to build core technical skills.",
              price: "Free",
              period: "forever access",
              features: [
                "500+ practice questions",
                "Basic CodeSpace environment",
                "Community forum access",
                "Standard study planner"
              ],
              cta: {
                text: "Get Started Free",
                href: "#"
              }
            },
            {
              name: "Pro Career",
              description: "Full access to advanced courses, projects, and company prep.",
              price: "$29",
              period: "per month",
              highlighted: true,
              includesPrevious: true,
              features: [
                "Everything in Starter",
                "50,000+ practice questions",
                "Full interactive CodeSpace",
                "Resume Builder and Checker",
                "Company interview prep"
              ],
              cta: {
                text: "Start Pro Trial",
                href: "#"
              }
            },
            {
              name: "Mentorship",
              description: "Personalized tutoring, English coaching, and direct hiring radar access.",
              price: "$79",
              period: "per month",
              includesPrevious: true,
              features: [
                "Everything in Pro Career",
                "1-on-1 expert tutoring",
                "English language coaching",
                "Hiring Radar priority access",
                "Dedicated career advisor"
              ],
              cta: {
                text: "Join Mentorship",
                href: "#"
              }
            }
          ]}
          enterprise={{
            label: "Enterprise",
            title: "Empower your team or university",
            description: "Custom learning paths, organizational analytics, and dedicated support for university cohorts and engineering teams.",
            cta: {
              text: "Contact Enterprise Sales",
              href: "#statement-dark-panel-board-1"
            }
          }}
        />
      </div>
    </>
  );
}

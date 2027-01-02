import CorporateHero from "@/components/sections/home/CorporateHero";
import CorporateEnvironments from "@/components/sections/home/CorporateEnvironments";
import CorporateCapabilities from "@/components/sections/home/CorporateCapabilities";
import CorporateTracks from "@/components/sections/home/CorporateTracks";
import CorporateModules from "@/components/sections/home/CorporateModules";
import CorporateWorkflow from "@/components/sections/home/CorporateWorkflow";
import CorporateTestimonials from "@/components/sections/home/CorporateTestimonials";
import CorporatePricing from "@/components/sections/home/CorporatePricing";
import CorporateFaq from "@/components/sections/home/CorporateFaq";
import CorporateCtaBanner from "@/components/sections/home/CorporateCtaBanner";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="CorporateHero" data-section="home">
        <CorporateHero
          tag="Elevate Your Career"
          title="Master Your Future with GrowthMind"
          description="Unlock your potential through professional-grade coding workspaces, AI-driven career tools, and a global learning community."
          primaryButton={{
            text: "Get Started",
            href: "#pricing",
          }}
          secondaryButton={{
            text: "Launch CodeSpace",
            href: "/codespace",
          }}
          highlights={[
            "Browser-based CodeSpace",
            "Instant resume feedback",
            "Structured daily study paths",
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/software-programming-web-development-concept_53876-176752.jpg?_wi=1"
          imageAlt="Computer screen showing structured software development code"
          metrics={[
            {
              label: "Active Learners",
              value: "25,000+",
              delta: "+24%",
            },
            {
              label: "Courses Completed",
              value: "15,000+",
              delta: "+18%",
            },
            {
              label: "Practice Questions",
              value: "50,000+",
            },
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="CorporateEnvironments" data-section="gallery-tilt-cards">
        <CorporateEnvironments
          tag="Core Environments"
          title="Explore Dedicated Specialized Learning Environments"
          description="Focused, purpose-built workspaces engineered to take you from foundational concepts to interview readiness."
          items={[
            {
              title: "Interactive CodeSpace Editor",
              tag: "Workspace",
              date: "2026 Edition",
              description: "Practice coding algorithms with structured environments and smart syntax tools.",
              href: "/codespace",
              linkLabel: "Explore Workspace",
              imageSrc: "https://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757399.jpg",
              imageAlt: "View of computer monitor display showing development workspace",
            },
            {
              title: "Career Placement Suite",
              tag: "Career Prep",
              date: "2026 Edition",
              description: "Optimize your resume and practice technical interview questions with instant automated feedback.",
              href: "/resume-builder",
              linkLabel: "Open Resume Builder",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-high-end-workspace-with-advanced-tech-tools-enhancing-productivity_482257-119752.jpg",
              imageAlt: "Clean modern office workspace equipped for technical productivity",
            },
            {
              title: "Collaborative Study Hub",
              tag: "Community",
              date: "2026 Edition",
              description: "Connect with peer learners, share projects, and tackle complex challenges together.",
              href: "#customers",
              linkLabel: "View Learner Stories",
              imageSrc: "https://img.b2bpic.net/free-photo/two-female-students-lesbians-having-fun-coffee-break-cafe_273609-9467.jpg",
              imageAlt: "Two students collaborating during a study break",
            },
          ]}
        />
      </div>

      <div id="product" data-webild-section="CorporateCapabilities" data-section="product">
        <CorporateCapabilities
          tag="Platform Suite"
          title="Integrated tools built for every stage of growth"
          description="Move seamlessly between coding practice, resume optimization, job tracking, and personalized guidance."
          items={[
            {
              tag: "CodeSpace",
              icon: "code-2",
              title: "Browser Code Workspaces",
              description: "Build software and run web projects directly in your browser with real-time feedback and structured exercise files.",
              note: "Multi-language code environment",
              href: "/codespace",
              ctaLabel: "Open CodeSpace",
              imageSrc: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg",
              imageAlt: "Clean HTML and software code on a dark screen",
            },
            {
              tag: "Practice Prep",
              icon: "target",
              title: "Curated Problem Sets",
              description: "Master algorithms, system design, and quantitative aptitude with instant solutions and detailed analytical explanations.",
              note: "50,000+ practice questions available",
              href: "/codespace",
              ctaLabel: "Start Practicing",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-looking-computer-monitor-with-charts-analyzing-statistics-information-data-create-project-report-doing-financial-research-pc-screen-with-network-presentation_482257-46960.jpg?_wi=1",
              imageAlt: "Professional reviewing analytics charts on a desktop monitor",
            },
            {
              tag: "Career Radar",
              icon: "briefcase",
              title: "Resume and Job Radar",
              description: "Scan your resume against technical job descriptions and track active hiring signals from leading technology companies.",
              note: "Automated feedback for job applications",
              href: "/resume-builder",
              ctaLabel: "Launch Resume Builder",
              imageSrc: "https://img.b2bpic.net/free-photo/two-coworkers-planning-new-strategy-analyzing-online-company-information-startup-office-business-partners-collaborating-analytics-presentation-using-laptop-papers_482257-75252.jpg",
              imageAlt: "Two colleagues reviewing career strategy and analytics on a laptop",
            },
            {
              tag: "AI Tutoring",
              icon: "sparkles",
              title: "Structured Daily Guidance",
              description: "Receive personalized learning schedules and practice spoken technical communication with dedicated AI speech coaches.",
              note: "Adaptive paths for every skill level",
              href: "#pricing",
              ctaLabel: "Explore Plans",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-sending-email-her-tablet_1157-434.jpg",
              imageAlt: "Learner organizing daily study tasks on a tablet",
            },
          ]}
        />
      </div>

      <div id="tracks" data-webild-section="CorporateTracks" data-section="tracks">
        <CorporateTracks
          tag="Learning Tracks"
          title="Structured tracks for every technical and career goal"
          description="Filter by coding fundamentals or placement prep to explore focused topic sets you can practice directly inside GrowthMind."
          items={[
            {
              category: "coding",
              icon: "code-2",
              tone: "blue",
              tag: "Core CS",
              title: "Data Structures & Algorithms",
              description: "Build problem-solving speed with graded exercises covering arrays, recursion, trees, graphs, and dynamic programming.",
              topics: ["Arrays", "Trees", "Graphs", "DP"],
              level: "Beginner to Advanced",
              href: "/codespace",
              ctaLabel: "Practice DSA",
            },
            {
              category: "coding",
              icon: "blocks",
              tone: "indigo",
              tag: "Architecture",
              title: "System Design & Scalability",
              description: "Understand how modern web services handle traffic, caching, data partitioning, and API reliability in interview rounds.",
              topics: ["Caching", "Load Balancing", "APIs", "Queues"],
              level: "Intermediate to Senior",
              href: "/codespace",
              ctaLabel: "Explore Track",
            },
            {
              category: "coding",
              icon: "globe",
              tone: "teal",
              tag: "Projects",
              title: "Web & Full-Stack Practice",
              description: "Build and test responsive web layouts, interactive scripts, and structured exercise files right inside your browser IDE.",
              topics: ["HTML", "CSS", "JavaScript", "Frontend"],
              level: "All Skill Levels",
              href: "/codespace",
              ctaLabel: "Open IDE",
            },
            {
              category: "coding",
              icon: "database",
              tone: "emerald",
              tag: "Data",
              title: "SQL & Database Queries",
              description: "Sharpen analytical querying with real-time SQL practice across joins, aggregations, window functions, and schema design.",
              topics: ["Joins", "Aggregations", "Indexing", "Schemas"],
              level: "Beginner to Intermediate",
              href: "/codespace",
              ctaLabel: "Run Queries",
            },
            {
              category: "career",
              icon: "calculator",
              tone: "amber",
              tag: "Exams",
              title: "Quantitative Aptitude",
              description: "Prepare for campus placements and screening tests with structured math, probability, and logical reasoning drills.",
              topics: ["Probability", "Logic", "Numbers", "Speed Drills"],
              level: "Placement Ready",
              href: "#pricing",
              ctaLabel: "View Plans",
            },
            {
              category: "career",
              icon: "speech",
              tone: "rose",
              tag: "Communication",
              title: "Technical English & Speech",
              description: "Practice explaining solutions clearly with vocabulary exercises, interactive speaking prompts, and structured feedback.",
              topics: ["Speaking", "Vocabulary", "Clarity", "Mock Answers"],
              level: "All Skill Levels",
              href: "#pricing",
              ctaLabel: "Explore Coaching",
            },
          ]}
        />
      </div>

      <div id="modules" data-webild-section="CorporateModules" data-section="modules">
        <CorporateModules
          tag="Complete Toolkit"
          title="Everything inside your GrowthMind workspace"
          description="Every study tool connects together so your coding practice, daily schedule, resume edits, and job tracking stay in one place."
          items={[
            {
              icon: "code-2",
              tone: "dark",
              featured: true,
              eyebrow: "Interactive IDE",
              title: "CodeSpace Browser Workbench",
              description: "Jump straight into coding without local setup. Switch languages, organize project files, highlight syntax clearly, and test solutions immediately.",
              points: [
                "Multi-language syntax highlighting",
                "Built-in SQL query playground",
                "Structured exercise file trees",
                "Fast browser-based execution",
              ],
              href: "/codespace",
              ctaLabel: "Launch CodeSpace",
            },
            {
              icon: "file-text",
              tone: "blue",
              eyebrow: "Career Suite",
              title: "Resume Builder & Checker",
              description: "Format clean recruiter-ready resumes, match keywords against job descriptions, and export straight to PDF.",
              points: [
                "Live layout switcher",
                "Job description keyword match",
                "Readiness checklist prompts",
              ],
              href: "/resume-builder",
              ctaLabel: "Build Resume",
            },
            {
              icon: "target",
              tone: "teal",
              eyebrow: "Practice Bank",
              title: "50,000+ Practice Questions",
              description: "Drill algorithms, SQL, system design, and aptitude sets with structured explanations.",
              points: [
                "Topic-wise problem collections",
                "Instant solution walkthroughs",
                "Progress tracking by track",
              ],
              href: "/codespace",
              ctaLabel: "Start Solving",
            },
            {
              icon: "compass",
              tone: "indigo",
              eyebrow: "Interview Ready",
              title: "Company Interview Prep",
              description: "Focus your preparation on the core technical rounds and role patterns that hiring teams evaluate.",
              points: [
                "Coding & SQL round prep",
                "System design frameworks",
                "Structured revision notes",
              ],
              href: "#pricing",
              ctaLabel: "See Pro Plan",
            },
            {
              icon: "calendar",
              tone: "amber",
              eyebrow: "Daily Rhythm",
              title: "Study Planner & Progress",
              description: "Stay consistent with daily study schedules designed to turn weekly practice into lasting mastery.",
              points: [
                "Balanced weekly study blocks",
                "Topic completion tracking",
                "Peer community discussions",
              ],
              href: "#pricing",
              ctaLabel: "Start Free",
            },
            {
              icon: "radar",
              tone: "rose",
              eyebrow: "Job Signals",
              title: "Hiring Radar & Advisor",
              description: "Track active openings alongside priority guidance and English coaching in the Mentorship tier.",
              points: [
                "Priority hiring radar access",
                "1-on-1 expert tutoring",
                "Dedicated career advisor",
              ],
              href: "#pricing",
              ctaLabel: "Join Mentorship",
            },
          ]}
        />
      </div>

      <div id="workflow" data-webild-section="CorporateWorkflow" data-section="workflow">
        <CorporateWorkflow
          tag="How It Works"
          title="A clear path from preparation to placement"
          steps={[
            {
              step: "01",
              icon: "book-open",
              title: "Build strong fundamentals",
              description: "Follow structured paths across data structures, algorithms, system design, and quantitative aptitude at your own pace.",
            },
            {
              step: "02",
              icon: "code-2",
              title: "Practice in CodeSpace",
              description: "Write, run, and refine code directly in the browser with structured exercises and instant syntax tools.",
            },
            {
              step: "03",
              icon: "briefcase",
              title: "Prepare for technical hiring",
              description: "Tailor your resume to job descriptions, practice spoken communication, and monitor active hiring opportunities.",
            },
          ]}
        />
      </div>

      <div id="customers" data-webild-section="CorporateTestimonials" data-section="customers">
        <CorporateTestimonials
          tag="Student Stories"
          title="Join Thousands of Successful Learners"
          description="Explore sample stories highlighting how learners use GrowthMind across coding prep, career transitions, and aptitude exams."
          items={[
            {
              company: "CodeSpace Prep",
              quote: "The CodeSpace environment is a game changer for interview prep.",
              name: "Alex R.",
              role: "Software Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-young-handsome-programmer-analyzing-software-codes-computer-screens-while-working-from-home_662251-1019.jpg?_wi=2",
              imageAlt: "Software developer reviewing code across dual monitors",
              stats: [
                {
                  label: "Interview Success",
                  value: "100%",
                },
              ],
            },
            {
              company: "Career Shift",
              quote: "I landed my dream job thanks to the resume builder and mock tests.",
              name: "Sarah C.",
              role: "Product Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/good-presentation-product-is-key_329181-11499.jpg?_wi=2",
              imageAlt: "Product manager presenting work clearly in an office",
              stats: [
                {
                  label: "Role Placement",
                  value: "Tech Lead",
                },
              ],
            },
            {
              company: "Data Community",
              quote: "The community support is second to none. Truly helpful people.",
              name: "Marcus V.",
              role: "Data Analyst",
              imageSrc: "https://img.b2bpic.net/free-photo/male-analyst-examining-monthly-budget-expenses-provide-strategic-advice_482257-121791.jpg",
              imageAlt: "Data analyst working through structured reports",
              stats: [
                {
                  label: "Questions Answered",
                  value: "50,000+",
                },
              ],
            },
            {
              company: "Aptitude Prep",
              quote: "Comprehensive aptitude materials kept me motivated throughout my exams.",
              name: "Priya S.",
              role: "Student",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-using-laptop-computer-smart-phone-beautiful-student-girl-working-laptop-outdoor_1328-650.jpg?_wi=2",
              imageAlt: "Student studying with a laptop and phone",
              stats: [
                {
                  label: "Exam Score",
                  value: "Top 1%",
                },
              ],
            },
            {
              company: "GrowthMind Alum",
              quote: "Finally, a platform that understands what developers really need.",
              name: "A client",
              role: "Engineering Grad",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiling-male-engineer-sitting-his-working-place-job-business-contractor-agenda-corporate-builder-property-plan-documents_140725-155606.jpg?_wi=2",
              imageAlt: "Engineering graduate smiling at a desk",
              stats: [
                {
                  label: "Courses Completed",
                  value: "15,000+",
                },
              ],
            },
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="CorporatePricing" data-section="pricing">
        <CorporatePricing
          tag="Pricing Plans"
          title="Flexible plans for every goal"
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
                "Standard study planner",
              ],
              cta: {
                text: "Get Started Free",
                href: "/codespace",
              },
            },
            {
              name: "Pro Career",
              description: "Full access to advanced courses, projects, and company prep.",
              price: "$29",
              period: "per month",
              highlighted: true,
              features: [
                "Everything in Starter",
                "50,000+ practice questions",
                "Full interactive CodeSpace",
                "Resume Builder and Checker",
                "Company interview prep",
              ],
              cta: {
                text: "Start Pro Trial",
                href: "#statement-dark-panel-board-1",
              },
            },
            {
              name: "Mentorship",
              description: "Personalized tutoring, English coaching, and direct hiring radar access.",
              price: "$79",
              period: "per month",
              features: [
                "Everything in Pro Career",
                "1-on-1 expert tutoring",
                "English language coaching",
                "Hiring Radar priority access",
                "Dedicated career advisor",
              ],
              cta: {
                text: "Join Mentorship",
                href: "#statement-dark-panel-board-1",
              },
            },
          ]}
          enterprise={{
            label: "Enterprise",
            title: "Empower your team or university",
            description: "Custom learning paths, organizational analytics, and dedicated support for university cohorts and engineering teams.",
            cta: {
              text: "Contact Enterprise Sales",
              href: "#statement-dark-panel-board-1",
            },
          }}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="CorporateFaq" data-section="faq-tray-accordion-1">
        <CorporateFaq
          tag="Help Center"
          title="Frequently Asked Questions"
          items={[
            {
              title: "Is GrowthMind free?",
              description: "We offer both free resources and a premium subscription for advanced tools.",
            },
            {
              title: "How does CodeSpace work?",
              description: "It provides a web-based IDE configured for various programming languages.",
            },
            {
              title: "Can I use the Resume Builder offline?",
              description: "The builder requires an internet connection to sync your progress.",
            },
            {
              title: "What is included in the practice question sets?",
              description: "You get access to over 50,000 practice questions covering data structures, algorithms, system design, and aptitude tests.",
            },
            {
              title: "How does the English Tutor feature work?",
              description: "It offers interactive speech practice, vocabulary exercises, and instant feedback to improve professional communication.",
            },
            {
              title: "What topics are covered in the learning tracks?",
              description: "Tracks cover data structures and algorithms, system design, web development, SQL databases, quantitative aptitude, and technical English speaking.",
            },
            {
              title: "Does the Study Planner work on the free tier?",
              description: "Yes, the Starter plan includes the standard study planner alongside community forum access, 500+ practice questions, and the basic CodeSpace environment.",
            },
            {
              title: "Can I export my resume as a PDF?",
              description: "Yes, the Resume Builder includes a Print / PDF export flow so you can switch layouts, match job keywords, and save a clean formatted sheet.",
            },
          ]}
          help={{
            label: "Support Team",
            title: "Still have questions?",
            description: "Chloe Bennett from support answers within an hour on working days.",
            cta: {
              text: "Talk to us",
              href: "#statement-dark-panel-board-1",
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg?_wi=1",
            imageAlt: "Support team representative smiling at a modern office desk",
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="CorporateCtaBanner" data-section="statement-dark-panel-board-1">
        <CorporateCtaBanner
          tag="Get Started Today"
          title="Ready to master your future?"
          description="Step into structured coding workspaces, build a recruiter-ready resume, and move your career forward with clarity."
          primaryCta={{
            text: "Get Started",
            href: "#pricing",
          }}
          secondaryCta={{
            text: "Contact Support",
            href: "#faq-tray-accordion-1",
          }}
          imageSrc="https://img.b2bpic.net/free-photo/code-editor-pc-display-used-build-applications-cozy-bright-living-room_482257-125360.jpg?_wi=1"
          imageAlt="Code editor displayed on a desktop screen in a bright workspace"
        />
      </div>
    </>
  );
}

import { useMemo, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Layers,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TemplateId = "modern" | "compact" | "executive";
type EditorTab = "profile" | "experience" | "education" | "skills" | "match";

type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string;
};

type EducationItem = {
  id: string;
  school: string;
  degree: string;
  period: string;
  details: string;
};

type ProjectItem = {
  id: string;
  name: string;
  stack: string;
  description: string;
};

type ResumeData = {
  name: string;
  title: string;
  email: string;
  location: string;
  website: string;
  summary: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
};

const SAMPLE_JOB_DESCRIPTION = `We are seeking a Frontend / Full-Stack Software Engineer proficient in TypeScript, React, Node.js, SQL, and REST APIs. Experience with automated testing, CI/CD, Docker, performance optimization, and system design is strongly valued. You will collaborate with product designers, ship accessible interfaces, and write clean, maintainable code.`;

const TRACKED_KEYWORDS = [
  "TypeScript",
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "PostgreSQL",
  "REST APIs",
  "GraphQL",
  "Tailwind CSS",
  "Testing",
  "CI/CD",
  "Docker",
  "AWS",
  "Git",
  "System Design",
  "Performance",
  "Accessibility",
  "Agile",
];

const INITIAL_RESUME: ResumeData = {
  name: "Jordan Ellis",
  title: "Full-Stack Software Engineer",
  email: "",
  location: "Austin, TX",
  website: "github.com/jordanellis-sample",
  summary:
    "Product-minded software engineer with 3+ years of experience building responsive web applications with TypeScript, React, and Node.js. Focused on clean architecture, fast page loads, and measurable user outcomes.",
  skills: [
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "REST APIs",
    "Tailwind CSS",
    "Git",
    "Automated Testing",
  ],
  experience: [
    {
      id: "exp-1",
      role: "Software Engineer",
      company: "Northstar Labs",
      period: "2024 – Present",
      bullets: [
        "Reduced initial dashboard load time by 38% through route-level code splitting and query caching.",
        "Shipped a shared React component library adopted across 4 product teams, cutting UI bug reports by 27%.",
        "Built REST API endpoints and SQL migrations serving 120k+ monthly requests with 99.9% uptime.",
      ].join(String.fromCharCode(10)),
    },
    {
      id: "exp-2",
      role: "Junior Frontend Developer",
      company: "Brightline Digital",
      period: "2022 – 2024",
      bullets: [
        "Delivered responsive customer portals in React and TypeScript with WCAG AA accessibility checks.",
        "Automated end-to-end smoke checks in CI, reducing regression QA time from 2 days to 30 minutes.",
      ].join(String.fromCharCode(10)),
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "State University",
      degree: "B.S. in Computer Science",
      period: "2018 – 2022",
      details: "Data Structures, Operating Systems, Databases, Software Engineering",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "AlgoBoard",
      stack: "React · TypeScript · IndexedDB",
      description:
        "Interactive coding tracker with spaced-repetition schedules and time-complexity checklists used to organize 200+ practice problems.",
    },
  ],
};

const TABS: { id: EditorTab; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills & Projects", icon: Layers },
  { id: "match", label: "Job Match", icon: Sparkles },
];

const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: "modern", label: "Modern" },
  { id: "compact", label: "Compact" },
  { id: "executive", label: "Executive" },
];

const inputClass =
  "w-full rounded-[0.75rem] border border-border bg-background px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground outline-none transition-colors focus:border-accent";

const labelClass = "mb-1.5 block text-[length:0.75rem] font-medium text-muted-foreground";

const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const ResumeBuilderStudio = () => {
  const reduce = useReducedMotion();
  const [resume, setResume] = useState<ResumeData>(INITIAL_RESUME);
  const [tab, setTab] = useState<EditorTab>("profile");
  const [template, setTemplate] = useState<TemplateId>("modern");
  const [newSkill, setNewSkill] = useState("");
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_DESCRIPTION);

  const fullResumeText = useMemo(() => {
    const parts = [
      resume.name,
      resume.title,
      resume.summary,
      resume.skills.join(" "),
      ...resume.experience.map((e) => `${e.role} ${e.company} ${e.bullets}`),
      ...resume.education.map((e) => `${e.school} ${e.degree} ${e.details}`),
      ...resume.projects.map((p) => `${p.name} ${p.stack} ${p.description}`),
    ];
    return parts.join(" ").toLowerCase();
  }, [resume]);

  const matchAnalysis = useMemo(() => {
    const jdLower = jobDescription.toLowerCase();
    const required = TRACKED_KEYWORDS.filter((kw) => jdLower.includes(kw.toLowerCase()));
    const matched = required.filter((kw) => fullResumeText.includes(kw.toLowerCase()));
    const missing = required.filter((kw) => !fullResumeText.includes(kw.toLowerCase()));
    const percent = required.length > 0 ? Math.round((matched.length / required.length) * 100) : 0;
    return { required, matched, missing, percent };
  }, [jobDescription, fullResumeText]);

  const readiness = useMemo(() => {
    const hasContact = Boolean(resume.name.trim() && resume.email.trim() && resume.location.trim());
    const hasSummary = resume.summary.trim().length >= 80;
    const bulletText = resume.experience.map((e) => e.bullets).join(" ");
    const hasMetrics = /\d+%|\d+\+|\$\d+|\d+x|\d+k/i.test(bulletText);
    const hasSkills = resume.skills.length >= 6;
    const hasProject = resume.projects.length >= 1;
    const checks = [
      { label: "Contact header complete", done: hasContact, weight: 20 },
      { label: "Focused summary (80+ chars)", done: hasSummary, weight: 20 },
      { label: "Quantified impact in bullets", done: hasMetrics, weight: 25 },
      { label: "6+ technical skills listed", done: hasSkills, weight: 20 },
      { label: "At least 1 project highlighted", done: hasProject, weight: 15 },
    ];
    const score = checks.reduce((sum, item) => sum + (item.done ? item.weight : 0), 0);
    return { score, checks };
  }, [resume]);

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { id: createId("exp"), role: "", company: "", period: "", bullets: "" },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addEducation = () => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: createId("edu"), school: "", degree: "", period: "", details: "" },
      ],
    }));
  };

  const removeEducation = (id: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: createId("proj"), name: "", stack: "", description: "" },
      ],
    }));
  };

  const removeProject = (id: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  };

  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newSkill.trim();
    if (!cleaned) return;
    if (!resume.skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      setResume((prev) => ({ ...prev, skills: [...prev.skills, cleaned] }));
    }
    setNewSkill("");
  };

  const quickAddSkill = (skill: string) => {
    if (!resume.skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
      setResume((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
    }
  };

  const removeSkill = (skill: string) => {
    setResume((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const handleReset = () => {
    setResume(INITIAL_RESUME);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
    setTemplate("modern");
    setTab("profile");
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.9, delay: 0.12 }}
      className="grid grid-cols-1 items-start gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] print:block print:grid-cols-1 print:gap-0"
    >
      {/* Left Editor Panel */}
      <div className="no-print flex min-w-0 flex-col gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2.4vw,2rem)] text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              Editing sample profile — replace with your details
            </p>
            <h2 className="mt-0.5 text-[length:calc(var(--text-h3)*0.85)] leading-[1.2] tracking-[-0.03em]">
              Resume Editor
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-background px-3.5 py-2 text-[length:var(--text-small)] text-foreground transition-opacity hover:opacity-80"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[length:var(--text-small)] text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Printer aria-hidden="true" className="size-3.5" />
              Print / PDF
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Resume sections">
          {TABS.map(({ id, label, icon: TabIcon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] transition-colors duration-200",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "bg-background text-foreground/80 hover:text-foreground",
                )}
              >
                <TabIcon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                {label}
              </button>
            );
          })}
        </div>

        {/* Template Picker */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-image)] bg-background p-2">
          <span className="pl-2 text-[length:0.75rem] font-medium text-muted-foreground">
            Layout style
          </span>
          <div className="flex gap-1">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setTemplate(tpl.id)}
                className={cn(
                  "cursor-pointer rounded-[0.625rem] px-3 py-1 text-[length:0.75rem] font-medium transition-colors duration-200",
                  template === tpl.id
                    ? "bg-deep text-deep-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Forms */}
        {tab === "profile" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rb-name" className={labelClass}>
                Full Name
              </label>
              <input
                id="rb-name"
                type="text"
                value={resume.name}
                onChange={(e) => setResume((p) => ({ ...p, name: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="rb-title" className={labelClass}>
                Target Role / Headline
              </label>
              <input
                id="rb-title"
                type="text"
                value={resume.title}
                onChange={(e) => setResume((p) => ({ ...p, title: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="rb-email" className={labelClass}>
                Email
              </label>
              <input
                id="rb-email"
                type="email"
                value={resume.email}
                onChange={(e) => setResume((p) => ({ ...p, email: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="rb-location" className={labelClass}>
                Location
              </label>
              <input
                id="rb-location"
                type="text"
                value={resume.location}
                onChange={(e) => setResume((p) => ({ ...p, location: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rb-website" className={labelClass}>
                Portfolio / GitHub / LinkedIn
              </label>
              <input
                id="rb-website"
                type="text"
                value={resume.website}
                onChange={(e) => setResume((p) => ({ ...p, website: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rb-summary" className={labelClass}>
                Professional Summary
              </label>
              <textarea
                id="rb-summary"
                rows={4}
                value={resume.summary}
                onChange={(e) => setResume((p) => ({ ...p, summary: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {tab === "experience" && (
          <div className="flex flex-col gap-4">
            {resume.experience.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[var(--radius-image)] bg-background p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[length:var(--text-small)] font-medium">
                    Role {idx + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeExperience(item.id)}
                    aria-label={`Remove role ${idx + 1}`}
                    className="inline-flex cursor-pointer items-center gap-1 text-[length:0.75rem] text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 aria-hidden="true" className="size-3.5" />
                    Remove
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      type="text"
                      value={item.role}
                      placeholder="Software Engineer"
                      onChange={(e) => updateExperience(item.id, { role: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company</label>
                    <input
                      type="text"
                      value={item.company}
                      placeholder="Company name"
                      onChange={(e) => updateExperience(item.id, { company: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Dates</label>
                    <input
                      type="text"
                      value={item.period}
                      placeholder="2023 – Present"
                      onChange={(e) => updateExperience(item.id, { period: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Impact bullets (one per line)</label>
                    <textarea
                      rows={3}
                      value={item.bullets}
                      placeholder="Shipped feature X resulting in Y% improvement."
                      onChange={(e) => updateExperience(item.id, { bullets: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addExperience}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-image)] border border-dashed border-foreground/20 bg-background/60 py-3 text-[length:var(--text-small)] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Plus aria-hidden="true" className="size-4" />
              Add experience
            </button>
          </div>
        )}

        {tab === "education" && (
          <div className="flex flex-col gap-4">
            {resume.education.map((item, idx) => (
              <div key={item.id} className="rounded-[var(--radius-image)] bg-background p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[length:var(--text-small)] font-medium">
                    Education {idx + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeEducation(item.id)}
                    aria-label={`Remove education ${idx + 1}`}
                    className="inline-flex cursor-pointer items-center gap-1 text-[length:0.75rem] text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 aria-hidden="true" className="size-3.5" />
                    Remove
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>School / University</label>
                    <input
                      type="text"
                      value={item.school}
                      onChange={(e) => updateEducation(item.id, { school: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Degree</label>
                    <input
                      type="text"
                      value={item.degree}
                      onChange={(e) => updateEducation(item.id, { degree: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Years</label>
                    <input
                      type="text"
                      value={item.period}
                      onChange={(e) => updateEducation(item.id, { period: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Coursework / Notes</label>
                    <input
                      type="text"
                      value={item.details}
                      onChange={(e) => updateEducation(item.id, { details: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addEducation}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-image)] border border-dashed border-foreground/20 bg-background/60 py-3 text-[length:var(--text-small)] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Plus aria-hidden="true" className="size-4" />
              Add education
            </button>
          </div>
        )}

        {tab === "skills" && (
          <div className="flex flex-col gap-5">
            <div className="rounded-[var(--radius-image)] bg-background p-4">
              <p className={labelClass}>Technical Skills</p>
              <form onSubmit={handleAddSkill} className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  placeholder="Add a skill (e.g. Docker)"
                  onChange={(e) => setNewSkill(e.target.value)}
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-[0.75rem] bg-primary px-4 py-2 text-[length:var(--text-small)] text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Add
                </button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2">
                {resume.skills.map((skill) => (
                  <div
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-[length:0.75rem] text-card-foreground"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="cursor-pointer opacity-60 hover:opacity-100"
                    >
                      <X aria-hidden="true" className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {resume.projects.map((proj, idx) => (
                <div key={proj.id} className="rounded-[var(--radius-image)] bg-background p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[length:var(--text-small)] font-medium">
                      Project {idx + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeProject(proj.id)}
                      aria-label={`Remove project ${idx + 1}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-[length:0.75rem] text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Project Name</label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Tech Stack</label>
                      <input
                        type="text"
                        value={proj.stack}
                        onChange={(e) => updateProject(proj.id, { stack: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Short Description</label>
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addProject}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-image)] border border-dashed border-foreground/20 bg-background/60 py-3 text-[length:var(--text-small)] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Plus aria-hidden="true" className="size-4" />
                Add project
              </button>
            </div>
          </div>
        )}

        {tab === "match" && (
          <div className="flex flex-col gap-4">
            <div>
              <label htmlFor="rb-jd" className={labelClass}>
                Paste target job description
              </label>
              <textarea
                id="rb-jd"
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="rounded-[var(--radius-image)] bg-background p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[length:var(--text-small)] font-medium">Keyword Alignment</p>
                <p className="text-[length:var(--text-h3)] leading-none tracking-[-0.03em] text-accent">
                  {matchAnalysis.percent}%
                </p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-card">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${matchAnalysis.percent}%` }}
                />
              </div>

              {matchAnalysis.matched.length > 0 && (
                <div className="mt-4">
                  <p className="text-[length:0.75rem] font-medium text-muted-foreground">
                    Matched ({matchAnalysis.matched.length})
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {matchAnalysis.matched.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[length:0.75rem] font-medium text-accent"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {matchAnalysis.missing.length > 0 && (
                <div className="mt-4">
                  <p className="text-[length:0.75rem] font-medium text-muted-foreground">
                    Missing — click to add to Skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {matchAnalysis.missing.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => quickAddSkill(kw)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-card px-2.5 py-0.5 text-[length:0.75rem] text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <Plus aria-hidden="true" className="size-3" />
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Preview Column */}
      <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24 print:static print:gap-0">
        {/* Live Score Card */}
        <div className="no-print rounded-[var(--radius-card)] bg-card p-5 text-card-foreground">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[length:0.75rem] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                Live Readiness Score
              </p>
              <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">
                Updates automatically as you refine your content
              </p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-none tracking-[-0.04em] text-foreground">
                {readiness.score}
              </span>
              <span className="text-[length:var(--text-small)] text-muted-foreground">/100</span>
            </div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${readiness.score}%` }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {readiness.checks.map((check) => (
              <div
                key={check.label}
                className={cn(
                  "inline-flex items-center gap-1.5 text-[length:0.75rem]",
                  check.done ? "text-foreground" : "text-muted-foreground/70",
                )}
              >
                <CheckCircle2
                  aria-hidden="true"
                  className={cn("size-3.5 shrink-0", check.done ? "text-accent" : "opacity-40")}
                />
                <span>{check.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Printable Live Resume Sheet */}
        <article
          id="resume-print-sheet"
          aria-label="Live resume preview"
          className={cn(
            "rounded-[var(--radius-image)] bg-muted text-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] ring-1 ring-border",
            template === "compact" ? "p-6 sm:p-7" : "p-7 sm:p-10",
          )}
        >
          {/* Sheet Header */}
          <header
            className={cn(
              "pb-5",
              template === "executive"
                ? "border-b-2 border-deep text-center"
                : template === "modern"
                  ? "border-b border-border"
                  : "border-b border-border pb-3.5",
            )}
          >
            <h3
              className={cn(
                "leading-[1.1] tracking-[-0.03em] text-deep",
                template === "compact"
                  ? "text-[1.5rem]"
                  : template === "executive"
                    ? "text-[1.95rem] uppercase tracking-[0.02em]"
                    : "text-[1.85rem]",
              )}
            >
              {resume.name || "Your Name"}
            </h3>
            <p
              className={cn(
                "mt-1 font-medium",
                template === "modern" ? "text-accent" : "text-muted-foreground",
                template === "compact" ? "text-[0.875rem]" : "text-[0.95rem]",
              )}
            >
              {resume.title || "Target Role"}
            </p>
            <div
              className={cn(
                "mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.75rem] text-muted-foreground",
                template === "executive" && "justify-center",
              )}
            >
              {resume.email && <span>{resume.email}</span>}
              {resume.location && <span>· {resume.location}</span>}
              {resume.website && <span>· {resume.website}</span>}
            </div>
          </header>

          {/* Summary */}
          {resume.summary.trim() && (
            <section className={cn(template === "compact" ? "mt-4" : "mt-5")}>
              <h4
                className={cn(
                  "text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
                  template === "modern" ? "text-accent" : "text-deep",
                )}
              >
                Summary
              </h4>
              <p className="mt-1.5 text-[0.8125rem] leading-[1.6] text-foreground/85">
                {resume.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <section className={cn(template === "compact" ? "mt-4" : "mt-6")}>
              <h4
                className={cn(
                  "text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
                  template === "modern" ? "text-accent" : "text-deep",
                )}
              >
                Experience
              </h4>
              <div className={cn("mt-2 flex flex-col", template === "compact" ? "gap-3" : "gap-4")}>
                {resume.experience.map((item) => {
                  const bullets = item.bullets
                    .split(String.fromCharCode(10))
                    .map((b) => b.replace(/\r/g, "").trim())
                    .filter(Boolean);
                  return (
                    <div key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[0.875rem] font-semibold text-deep">
                          {item.role || "Role"}
                          {item.company && (
                            <span className="font-normal text-muted-foreground">
                              {" "}
                              — {item.company}
                            </span>
                          )}
                        </p>
                        {item.period && (
                          <span className="text-[0.75rem] text-muted-foreground">
                            {item.period}
                          </span>
                        )}
                      </div>
                      {bullets.length > 0 && (
                        <ul className="mt-1.5 flex list-disc flex-col gap-1 pl-4 text-[0.8rem] leading-[1.55] text-foreground/85">
                          {bullets.map((line, i) => (
                            <li key={`${item.id}-b-${i}`}>{line}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <section className={cn(template === "compact" ? "mt-4" : "mt-6")}>
              <h4
                className={cn(
                  "text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
                  template === "modern" ? "text-accent" : "text-deep",
                )}
              >
                Projects
              </h4>
              <div className="mt-2 flex flex-col gap-3">
                {resume.projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[0.85rem] font-semibold text-deep">
                        {proj.name || "Project"}
                      </p>
                      {proj.stack && (
                        <span className="text-[0.72rem] text-muted-foreground">{proj.stack}</span>
                      )}
                    </div>
                    {proj.description && (
                      <p className="mt-1 text-[0.8rem] leading-[1.55] text-foreground/85">
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <section className={cn(template === "compact" ? "mt-4" : "mt-6")}>
              <h4
                className={cn(
                  "text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
                  template === "modern" ? "text-accent" : "text-deep",
                )}
              >
                Education
              </h4>
              <div className="mt-2 flex flex-col gap-2.5">
                {resume.education.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[0.85rem] font-semibold text-deep">
                        {item.degree || "Degree"}
                        {item.school && (
                          <span className="font-normal text-muted-foreground">
                            {" "}
                            — {item.school}
                          </span>
                        )}
                      </p>
                      {item.period && (
                        <span className="text-[0.75rem] text-muted-foreground">{item.period}</span>
                      )}
                    </div>
                    {item.details && (
                      <p className="mt-0.5 text-[0.78rem] text-muted-foreground">{item.details}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <section className={cn(template === "compact" ? "mt-4" : "mt-6")}>
              <h4
                className={cn(
                  "text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
                  template === "modern" ? "text-accent" : "text-deep",
                )}
              >
                Skills
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <span
                    key={skill}
                    className={cn(
                      "text-[0.75rem]",
                      template === "modern"
                        ? "rounded-full bg-card px-2.5 py-0.5 text-card-foreground"
                        : "after:ml-1.5 after:text-muted-foreground after:content-['•'] last:after:content-none",
                    )}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </motion.div>
  );
};

export default ResumeBuilderStudio;

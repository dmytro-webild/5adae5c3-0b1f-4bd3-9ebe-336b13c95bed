import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Database,
  Download,
  Eye,
  FileCode2,
  FileText,
  Lightbulb,
  Maximize2,
  Minimize2,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LanguagePicker from "./LanguagePicker";
import {
  CHALLENGES,
  LANGUAGE_MAP,
  LANGUAGES,
  PINNED_LANGUAGE_IDS,
  PLAYGROUND_TEMPLATES,
  type Challenge,
  type LanguageId,
} from "./languages";
import { runSampleSql, SAMPLE_SQL_TABLES, type SqlResult } from "./sqlEngine";
import { highlightCode } from "./syntaxHighlight";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WorkspaceMode = "challenges" | "playground";

type TestResult = {
  label: string;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  passed: boolean;
  error?: string;
};

type RunSummary = {
  passed: number;
  total: number;
  durationMs: number;
  logs: string[];
  results: TestResult[];
  compileError?: string;
  modeNote?: string;
  isSamplePreview?: boolean;
  isPlayground?: boolean;
};

const formatValue = (value: unknown): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const normalizeForCompare = (challengeId: string, value: unknown): string => {
  if (challengeId === "group-anagrams" && Array.isArray(value)) {
    const normalized = value
      .map((group) => (Array.isArray(group) ? [...group].map(String).sort() : [String(group)]))
      .sort((a, b) => a.join(",").localeCompare(b.join(",")));
    return JSON.stringify(normalized);
  }
  return formatValue(value);
};

const buildNotesTemplate = (challenge: Challenge) =>
  `# ${challenge.title} — Study Notes

- Category: ${challenge.category}
- Difficulty: ${challenge.difficulty}
- Target Time: ${challenge.timeComplexity}
- Target Space: ${challenge.spaceComplexity}

## Key idea
${challenge.hint}

## Edge cases to double check
- Empty or minimal input length
- Duplicate values or repeated characters
- Off-by-one boundaries in loops or pointers`;

const CodeSpaceWorkbench = () => {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<WorkspaceMode>("challenges");
  const [challengeId, setChallengeId] = useState<string>(CHALLENGES[0].id);
  const [language, setLanguage] = useState<LanguageId>("javascript");
  const [activeTab, setActiveTab] = useState<"code" | "notes">("code");
  const [showHint, setShowHint] = useState(false);
  const [copied, setCopied] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [fontSize, setFontSize] = useState<13 | 14 | 15>(13);
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({ line: 1, col: 1 });
  const [codeByKey, setCodeByKey] = useState<Record<string, string>>({});
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [runSummary, setRunSummary] = useState<RunSummary | null>(null);
  const [sqlResult, setSqlResult] = useState<SqlResult | null>(null);
  const [htmlRefreshKey, setHtmlRefreshKey] = useState(0);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);

  const langMeta = LANGUAGE_MAP[language];

  const challenge = useMemo(
    () => CHALLENGES.find((item) => item.id === challengeId) ?? CHALLENGES[0],
    [challengeId],
  );

  const codeKey =
    mode === "playground" ? `playground:${language}` : `${challenge.id}:${language}`;

  const currentCode =
    codeByKey[codeKey] ??
    (mode === "playground" ? PLAYGROUND_TEMPLATES[language] : challenge.starter[language]);

  const currentNotes = notesById[challenge.id] ?? buildNotesTemplate(challenge);

  const lines = useMemo(() => currentCode.replaceAll("\r\n", "\n").split("\n"), [currentCode]);
  const lineCount = Math.max(18, lines.length);

  const highlightedNodes = useMemo(
    () => highlightCode(currentCode, language),
    [currentCode, language],
  );

  // Show default pinned languages + current custom choice if it's not already pinned
  const dockLanguageIds = useMemo<LanguageId[]>(() => {
    if (PINNED_LANGUAGE_IDS.includes(language)) return PINNED_LANGUAGE_IDS;
    return [language, ...PINNED_LANGUAGE_IDS];
  }, [language]);

  const activeFileName = useMemo(() => {
    if (mode === "playground") return langMeta.fileName;
    if (language === "htmlcss" || language === "sql") return langMeta.fileName;
    return `${challenge.id}.${langMeta.ext}`;
  }, [mode, langMeta, language, challenge.id]);

  const syncCursor = (target: HTMLTextAreaElement) => {
    const upto = target.value.slice(0, target.selectionStart);
    const split = upto.replaceAll("\r\n", "\n").split("\n");
    setCursorPos({ line: split.length, col: (split[split.length - 1]?.length ?? 0) + 1 });
  };

  const handleSelectChallenge = (id: string) => {
    setChallengeId(id);
    setShowHint(false);
    setRunSummary(null);
    setSqlResult(null);
    setActiveTab("code");
    setCursorPos({ line: 1, col: 1 });
  };

  const handleModeChange = (nextMode: WorkspaceMode) => {
    setMode(nextMode);
    setRunSummary(null);
    setSqlResult(null);
    setActiveTab("code");
    setCursorPos({ line: 1, col: 1 });
  };

  const handleLanguageChange = (nextLang: LanguageId) => {
    setLanguage(nextLang);
    setRunSummary(null);
    setSqlResult(null);
    setActiveTab("code");
    setCursorPos({ line: 1, col: 1 });
    if (nextLang === "sql") {
      const nextKey =
        mode === "playground" ? `playground:${nextLang}` : `${challenge.id}:${nextLang}`;
      const starterSql =
        codeByKey[nextKey] ??
        (mode === "playground" ? PLAYGROUND_TEMPLATES.sql : challenge.starter.sql);
      setSqlResult(runSampleSql(starterSql));
    }
  };

  const handleCodeChange = (value: string) => {
    setCodeByKey((prev) => ({ ...prev, [codeKey]: value }));
  };

  const handleReset = () => {
    setCodeByKey((prev) => {
      const next = { ...prev };
      delete next[codeKey];
      return next;
    });
    setRunSummary(null);
    setSqlResult(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([currentCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = activeFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleEditorScroll = () => {
    if (!editorRef.current || !highlightRef.current) return;
    highlightRef.current.scrollTop = editorRef.current.scrollTop;
    highlightRef.current.scrollLeft = editorRef.current.scrollLeft;
  };

  const handleEditorKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${currentCode.slice(0, start)}  ${currentCode.slice(end)}`;
      handleCodeChange(next);
      requestAnimationFrame(() => {
        if (editorRef.current) {
          editorRef.current.selectionStart = start + 2;
          editorRef.current.selectionEnd = start + 2;
          syncCursor(editorRef.current);
        }
      });
    }
  };

  const handleInsertSqlTableQuery = (tableName: string) => {
    const q = `-- Inspect all rows from ${tableName}
SELECT * FROM ${tableName} LIMIT 6;`;
    handleCodeChange(q);
    setSqlResult(runSampleSql(q));
  };

  const handleRun = () => {
    if (langMeta.runtime === "live-html") {
      setHtmlRefreshKey((k) => k + 1);
      return;
    }

    if (langMeta.runtime === "live-sql") {
      setSqlResult(runSampleSql(currentCode));
      return;
    }

    if (langMeta.runtime === "editor-only") {
      if (mode === "playground") {
        setRunSummary({
          passed: 0,
          total: 0,
          durationMs: 0,
          logs: [],
          results: [],
          isSamplePreview: true,
          isPlayground: true,
          modeNote: `This browser workspace executes JavaScript, HTML + CSS, and basic SQL live. ${langMeta.label} (${langMeta.versionLabel}) gives you full syntax highlighting, starter code, copy, and download (${activeFileName}) to run locally.`,
        });
        return;
      }

      setRunSummary({
        passed: 0,
        total: challenge.testCases.length,
        durationMs: 0,
        logs: [],
        results: challenge.testCases.map((tc) => ({
          label: tc.label,
          inputDisplay: tc.inputDisplay,
          expectedDisplay: formatValue(tc.expected),
          actualDisplay: formatValue(tc.expected),
          passed: true,
        })),
        isSamplePreview: true,
        modeNote: `Live execution in the browser runs JavaScript, HTML + CSS, and SQL. ${langMeta.label} displays sample expected test cases only — copy or download ${activeFileName} to run with your local compiler.`,
      });
      return;
    }

    // Live JavaScript execution
    const logs: string[] = [];
    const safeConsole = {
      log: (...args: unknown[]) => {
        logs.push(args.map((a) => (typeof a === "string" ? a : formatValue(a))).join(" "));
      },
      warn: (...args: unknown[]) => {
        logs.push(
          `warn: ${args.map((a) => (typeof a === "string" ? a : formatValue(a))).join(" ")}`,
        );
      },
      error: (...args: unknown[]) => {
        logs.push(
          `error: ${args.map((a) => (typeof a === "string" ? a : formatValue(a))).join(" ")}`,
        );
      },
    };

    const startTime = performance.now();

    if (mode === "playground") {
      try {
        const runner = new Function("console", `"use strict";
${currentCode}`) as (
          consoleObj: typeof safeConsole,
        ) => void;
        runner(safeConsole);
        setRunSummary({
          passed: 0,
          total: 0,
          durationMs: Math.max(0.1, Math.round((performance.now() - startTime) * 10) / 10),
          logs: logs.length > 0 ? logs : ["Executed successfully (no console.log output)."],
          results: [],
          isPlayground: true,
        });
      } catch (err) {
        setRunSummary({
          passed: 0,
          total: 0,
          durationMs: Math.round((performance.now() - startTime) * 10) / 10,
          logs,
          results: [],
          isPlayground: true,
          compileError: err instanceof Error ? err.message : String(err),
        });
      }
      return;
    }

    try {
      const factory = new Function(
        "console",
        `"use strict";
${currentCode}
return typeof ${challenge.fnName} === "function" ? ${challenge.fnName} : null;`,
      ) as (consoleObj: typeof safeConsole) => ((...args: unknown[]) => unknown) | null;

      const userFn = factory(safeConsole);
      if (!userFn) {
        setRunSummary({
          passed: 0,
          total: challenge.testCases.length,
          durationMs: Math.round((performance.now() - startTime) * 100) / 100,
          logs,
          results: [],
          compileError: `Expected a function named "${challenge.fnName}".`,
        });
        return;
      }

      const results: TestResult[] = challenge.testCases.map((tc) => {
        try {
          const clonedArgs = tc.args.map((arg) =>
            typeof arg === "object" && arg !== null ? structuredClone(arg) : arg,
          );
          const actual = userFn(...clonedArgs);
          const passed =
            normalizeForCompare(challenge.id, actual) ===
            normalizeForCompare(challenge.id, tc.expected);
          return {
            label: tc.label,
            inputDisplay: tc.inputDisplay,
            expectedDisplay: formatValue(tc.expected),
            actualDisplay: formatValue(actual),
            passed,
          };
        } catch (err) {
          return {
            label: tc.label,
            inputDisplay: tc.inputDisplay,
            expectedDisplay: formatValue(tc.expected),
            actualDisplay: "Runtime Error",
            passed: false,
            error: err instanceof Error ? err.message : String(err),
          };
        }
      });

      const passed = results.filter((r) => r.passed).length;
      setRunSummary({
        passed,
        total: results.length,
        durationMs: Math.max(0.1, Math.round((performance.now() - startTime) * 10) / 10),
        logs,
        results,
      });
    } catch (err) {
      setRunSummary({
        passed: 0,
        total: challenge.testCases.length,
        durationMs: Math.round((performance.now() - startTime) * 10) / 10,
        logs,
        results: [],
        compileError: err instanceof Error ? err.message : String(err),
      });
    }
  };

  const runButtonLabel =
    langMeta.runtime === "live-html"
      ? "Refresh Preview"
      : langMeta.runtime === "live-sql"
        ? "Run Query"
        : langMeta.runtime === "live-js"
          ? mode === "playground"
            ? "Run Code"
            : "Run Tests"
          : mode === "playground"
            ? "Run Info"
            : "Sample Cases";

  const showSidebar =
    !focusMode &&
    ((mode === "challenges" && language !== "htmlcss") ||
      (mode === "playground" && language === "sql"));

  const showSideHtmlPreview = language === "htmlcss";

  const codeTypographyStyle = {
    fontSize: `${fontSize}px`,
    lineHeight: 1.65,
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
      className="flex min-h-[calc(100svh-7.25rem)] flex-1 flex-col overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_45%,transparent)] ring-1 ring-deep-foreground/10"
    >
      {/* Top IDE Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-deep-foreground/10 bg-deep px-4 py-3 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-accent/85" />
          </div>

          <div className="flex min-w-0 items-center gap-2 rounded-full bg-deep-foreground/8 px-3 py-1 text-[length:var(--text-small)] text-deep-foreground/85">
            <Code2 aria-hidden="true" className="size-3.5 shrink-0 text-accent" strokeWidth={1.75} />
            <span className="truncate">
              codespace / {mode === "playground" ? "playground" : challenge.id}
            </span>
          </div>

          {/* Mode Toggle */}
          <div
            className="flex rounded-[0.75rem] bg-deep-foreground/8 p-0.5"
            role="tablist"
            aria-label="Workspace mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "challenges"}
              onClick={() => handleModeChange("challenges")}
              className={cn(
                "cursor-pointer rounded-[0.625rem] px-3 py-1 text-[length:0.75rem] font-medium transition-colors duration-200",
                mode === "challenges"
                  ? "bg-deep-foreground/16 text-deep-foreground"
                  : "text-deep-foreground/55 hover:text-deep-foreground",
              )}
            >
              Challenges
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "playground"}
              onClick={() => handleModeChange("playground")}
              className={cn(
                "cursor-pointer rounded-[0.625rem] px-3 py-1 text-[length:0.75rem] font-medium transition-colors duration-200",
                mode === "playground"
                  ? "bg-deep-foreground/16 text-deep-foreground"
                  : "text-deep-foreground/55 hover:text-deep-foreground",
              )}
            >
              Playground
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LanguagePicker value={language} onChange={handleLanguageChange} />

          <button
            type="button"
            onClick={handleRun}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[0.75rem] bg-accent px-4 py-1.5 text-[length:var(--text-small)] font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
          >
            {langMeta.runtime === "live-html" ? (
              <Eye aria-hidden="true" className="size-3.5" />
            ) : (
              <Play aria-hidden="true" className="size-3.5 fill-current" />
            )}
            {runButtonLabel}
          </button>
        </div>
      </div>

      {/* Quick Language Dock */}
      <div
        aria-label="Quick language switcher"
        className="flex items-center gap-1.5 overflow-x-auto border-b border-deep-foreground/10 bg-black/20 px-4 py-2 sm:px-5"
      >
        <span className="mr-1 shrink-0 text-[length:0.6875rem] uppercase tracking-[0.06em] text-deep-foreground/40">
          Languages
        </span>
        {dockLanguageIds.map((id) => {
          const item = LANGUAGE_MAP[id];
          const active = id === language;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleLanguageChange(id)}
              className={cn(
                "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[length:0.75rem] transition-colors duration-150",
                active
                  ? "border-accent/60 bg-accent/20 text-deep-foreground"
                  : "border-transparent bg-deep-foreground/6 text-deep-foreground/65 hover:border-deep-foreground/15 hover:text-deep-foreground",
              )}
            >
              <span className={cn("size-1.5 rounded-full", item.dotClass)} aria-hidden="true" />
              <span>{item.label}</span>
              {item.runtime !== "editor-only" && (
                <Sparkles aria-hidden="true" className="size-2.5 text-emerald-300" />
              )}
            </button>
          );
        })}
        <span className="ml-auto shrink-0 pl-2 text-[length:0.6875rem] text-deep-foreground/40">
          +{LANGUAGES.length - dockLanguageIds.length} more in selector
        </span>
      </div>

      {/* Main Workbench Area */}
      <div
        className={cn(
          "grid flex-1 grid-cols-1",
          showSideHtmlPreview
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
            : showSidebar && mode === "challenges"
              ? "lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,14rem)_minmax(0,19rem)_minmax(0,1fr)]"
              : showSidebar && mode === "playground"
                ? "lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]"
                : "grid-cols-1",
        )}
      >
        {/* Challenges List Sidebar */}
        {showSidebar && mode === "challenges" && (
          <aside
            aria-label="Practice challenges"
            className="border-b border-deep-foreground/10 p-3 lg:col-span-2 xl:col-span-1 xl:border-b-0 xl:border-r"
          >
            <p className="px-2 pb-2 text-[length:0.75rem] uppercase tracking-[0.06em] text-deep-foreground/50">
              Sample Exercises
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-1">
              {CHALLENGES.map((item) => {
                const active = item.id === challenge.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectChallenge(item.id)}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[0.75rem] px-3 py-2.5 text-left transition-colors duration-200",
                      active
                        ? "bg-deep-foreground/12 text-deep-foreground"
                        : "text-deep-foreground/65 hover:bg-deep-foreground/6 hover:text-deep-foreground",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[length:var(--text-small)] font-medium">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[length:0.75rem] text-deep-foreground/45">
                        {item.difficulty} · {item.category}
                      </p>
                    </div>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 transition-transform duration-200",
                        active ? "translate-x-0.5 text-accent" : "opacity-30 group-hover:opacity-70",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* SQL Schema Sidebar (Playground & Challenges SQL mode) */}
        {showSidebar && language === "sql" && (
          <aside
            aria-label="Sample SQL tables"
            className="flex flex-col gap-3 border-b border-deep-foreground/10 p-4 lg:border-b-0 lg:border-r"
          >
            <div className="flex items-center gap-2 text-[length:0.75rem] uppercase tracking-[0.06em] text-deep-foreground/55">
              <Database aria-hidden="true" className="size-3.5 text-teal-300" />
              Sample Tables
            </div>
            <p className="text-[length:0.75rem] leading-[1.5] text-deep-foreground/55">
              Click any table to preview its rows with a live query.
            </p>
            <div className="flex flex-col gap-2">
              {SAMPLE_SQL_TABLES.map((tbl) => (
                <button
                  key={tbl.name}
                  type="button"
                  onClick={() => handleInsertSqlTableQuery(tbl.name)}
                  className="cursor-pointer rounded-[0.75rem] border border-deep-foreground/10 bg-deep-foreground/5 p-3 text-left transition-colors hover:border-teal-300/40 hover:bg-deep-foreground/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:var(--text-small)] font-medium text-teal-300">
                      {tbl.name}
                    </span>
                    <span className="text-[length:0.6875rem] text-deep-foreground/45">
                      {tbl.rows.length} rows
                    </span>
                  </div>
                  <p className="mt-1.5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.6875rem] leading-[1.5] text-deep-foreground/55">
                    {tbl.columns.join(", ")}
                  </p>
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Problem Statement Column (Challenges mode, non-SQL, non-HTML) */}
        {showSidebar && mode === "challenges" && language !== "sql" && (
          <div className="flex flex-col gap-5 border-b border-deep-foreground/10 p-5 lg:border-b-0 lg:border-r">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[length:0.75rem] font-medium text-[color-mix(in_srgb,var(--accent)_35%,var(--deep-foreground))] ring-1 ring-accent/35">
                  {challenge.difficulty}
                </span>
                <span className="rounded-full bg-deep-foreground/10 px-2.5 py-0.5 text-[length:0.75rem] text-deep-foreground/75">
                  {challenge.category}
                </span>
              </div>
              <h3 className="mt-3 text-[length:calc(var(--text-h3)*0.8)] leading-[1.25] tracking-[-0.02em] text-deep-foreground">
                {challenge.title}
              </h3>
              <p className="mt-3 text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/72">
                {challenge.prompt}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {challenge.examples.map((ex, idx) => (
                <div
                  key={`${challenge.id}-ex-${idx}`}
                  className="rounded-[0.75rem] bg-deep-foreground/6 p-3 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem] leading-[1.55]"
                >
                  <p className="text-deep-foreground/50">Example {idx + 1}</p>
                  <p className="mt-1 text-deep-foreground/90">Input: {ex.input}</p>
                  <p className="text-[color-mix(in_srgb,var(--accent)_35%,var(--deep-foreground))]">
                    Output: {ex.output}
                  </p>
                  {ex.note && (
                    <p className="mt-1 font-[family-name:var(--font-body)] text-deep-foreground/55">
                      {ex.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[length:0.75rem] text-deep-foreground/55">
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5" />
                Time {challenge.timeComplexity}
              </span>
              <span>Space {challenge.spaceComplexity}</span>
            </div>

            <div className="mt-auto">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-deep-foreground/8 px-3.5 py-1.5 text-[length:var(--text-small)] text-deep-foreground/80 transition-colors duration-200 hover:bg-deep-foreground/14"
              >
                <Lightbulb aria-hidden="true" className="size-3.5 text-accent" />
                {showHint ? "Hide Hint" : "Show Hint"}
              </button>
              {showHint && (
                <p className="mt-3 rounded-[0.75rem] border border-accent/25 bg-accent/10 p-3 text-[length:var(--text-small)] leading-[1.55] text-deep-foreground/85">
                  {challenge.hint}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Code Editor & Output Column */}
        <div
          className={cn(
            "flex min-w-0 flex-col",
            showSideHtmlPreview && "border-b border-deep-foreground/10 lg:border-b-0 lg:border-r",
          )}
        >
          {/* File Tab Strip & Utility Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-deep-foreground/10 px-3 py-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab("code")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-[0.625rem] px-3 py-1.5 text-[length:var(--text-small)] transition-colors duration-200",
                  activeTab === "code"
                    ? "bg-deep-foreground/12 text-deep-foreground"
                    : "text-deep-foreground/55 hover:text-deep-foreground",
                )}
              >
                <FileCode2 aria-hidden="true" className={cn("size-3.5", langMeta.accentClass)} />
                {activeFileName}
              </button>
              {mode === "challenges" && (
                <button
                  type="button"
                  onClick={() => setActiveTab("notes")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-[0.625rem] px-3 py-1.5 text-[length:var(--text-small)] transition-colors duration-200",
                    activeTab === "notes"
                      ? "bg-deep-foreground/12 text-deep-foreground"
                      : "text-deep-foreground/55 hover:text-deep-foreground",
                  )}
                >
                  <FileText aria-hidden="true" className="size-3.5" />
                  notes.md
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {activeTab === "code" && (
                <>
                  <div className="mr-1 hidden items-center rounded-[0.5rem] bg-deep-foreground/6 p-0.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => setFontSize((s) => (s === 13 ? 13 : ((s - 1) as 13 | 14 | 15)))}
                      aria-label="Decrease font size"
                      className="cursor-pointer rounded px-1.5 py-0.5 text-[length:0.6875rem] text-deep-foreground/60 hover:text-deep-foreground"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontSize((s) => (s === 15 ? 15 : ((s + 1) as 13 | 14 | 15)))}
                      aria-label="Increase font size"
                      className="cursor-pointer rounded px-1.5 py-0.5 text-[length:0.6875rem] text-deep-foreground/60 hover:text-deep-foreground"
                    >
                      A+
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[0.625rem] px-2 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground"
                  >
                    {copied ? (
                      <>
                        <Check aria-hidden="true" className="size-3.5 text-emerald-300" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="size-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[0.625rem] px-2 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground"
                  >
                    <Download aria-hidden="true" className="size-3.5" />
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[0.625rem] px-2 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground"
                  >
                    <RotateCcw aria-hidden="true" className="size-3.5" />
                    Reset
                  </button>
                </>
              )}
              {!showSideHtmlPreview && (mode === "challenges" || language === "sql") && (
                <button
                  type="button"
                  onClick={() => setFocusMode((f) => !f)}
                  aria-label={focusMode ? "Show sidebar" : "Focus editor"}
                  className="hidden cursor-pointer items-center gap-1 rounded-[0.625rem] px-2 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground lg:inline-flex"
                >
                  {focusMode ? (
                    <Minimize2 aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Maximize2 aria-hidden="true" className="size-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Code / Notes Surface with Syntax Highlight Overlay */}
          {activeTab === "code" ? (
            <div className="relative flex min-h-[25rem] flex-1 overflow-hidden bg-black/30">
              <div
                aria-hidden="true"
                style={codeTypographyStyle}
                className="select-none border-r border-deep-foreground/8 px-3 pb-8 pt-4 text-right font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-deep-foreground/30"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div
                    key={idx}
                    className={cn(cursorPos.line === idx + 1 && "text-deep-foreground/75")}
                  >
                    {idx + 1}
                  </div>
                ))}
              </div>

              <div className="relative min-w-0 flex-1 overflow-hidden">
                <pre
                  ref={highlightRef}
                  aria-hidden="true"
                  style={codeTypographyStyle}
                  className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre px-4 pb-8 pt-4 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-deep-foreground/90"
                >
                  {highlightedNodes}
                  {String.fromCharCode(10)}
                </pre>
                <textarea
                  ref={editorRef}
                  aria-label={`${mode === "playground" ? "Playground" : challenge.title} ${langMeta.label} editor`}
                  value={currentCode}
                  rows={lineCount}
                  wrap="off"
                  onChange={(e) => {
                    handleCodeChange(e.target.value);
                    syncCursor(e.currentTarget);
                  }}
                  onScroll={handleEditorScroll}
                  onClick={(e) => syncCursor(e.currentTarget)}
                  onKeyUp={(e) => syncCursor(e.currentTarget)}
                  onKeyDown={handleEditorKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  style={codeTypographyStyle}
                  className="relative z-10 h-full min-h-[25rem] w-full resize-none overflow-auto whitespace-pre bg-transparent px-4 pb-8 pt-4 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-transparent caret-deep-foreground outline-none selection:bg-accent/40"
                />
              </div>
            </div>
          ) : (
            <textarea
              aria-label={`${challenge.title} study notes`}
              value={currentNotes}
              onChange={(e) =>
                setNotesById((prev) => ({ ...prev, [challenge.id]: e.target.value }))
              }
              className="min-h-[25rem] w-full flex-1 resize-none bg-black/30 p-5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.8125rem] leading-[1.65] text-deep-foreground/90 outline-none"
            />
          )}

          {/* Output Panel (hidden on HTML+CSS since preview lives side-by-side) */}
          {!showSideHtmlPreview && (
            <div className="border-t border-deep-foreground/10 bg-deep p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-deep-foreground/85">
                  {language === "sql" ? (
                    <Database aria-hidden="true" className="size-4 text-teal-300" />
                  ) : (
                    <Terminal aria-hidden="true" className="size-4 text-accent" />
                  )}
                  {language === "sql"
                    ? "Query Result"
                    : mode === "playground"
                      ? "Console Output"
                      : "Test Output"}
                </div>

                {language === "sql" && sqlResult && !sqlResult.error && (
                  <div className="flex items-center gap-3 text-[length:0.75rem]">
                    <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 font-medium text-teal-300">
                      {sqlResult.rows.length} {sqlResult.rows.length === 1 ? "row" : "rows"}
                    </span>
                    <span className="text-deep-foreground/50">{sqlResult.durationMs} ms</span>
                  </div>
                )}

                {language !== "sql" && runSummary && !runSummary.compileError && (
                  <div className="flex items-center gap-3 text-[length:0.75rem]">
                    {runSummary.isPlayground ? (
                      <span className="rounded-full bg-deep-foreground/12 px-2.5 py-0.5 font-medium text-deep-foreground/85">
                        {runSummary.isSamplePreview ? "Editor mode" : "Ran live"}
                      </span>
                    ) : runSummary.isSamplePreview ? (
                      <span className="rounded-full bg-deep-foreground/12 px-2.5 py-0.5 font-medium text-deep-foreground/85">
                        Sample output ({runSummary.total} cases)
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 font-medium",
                          runSummary.passed === runSummary.total
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-amber-500/20 text-amber-200",
                        )}
                      >
                        {runSummary.passed}/{runSummary.total} passed
                      </span>
                    )}
                    {runSummary.durationMs > 0 && (
                      <span className="text-deep-foreground/50">{runSummary.durationMs} ms</span>
                    )}
                  </div>
                )}
              </div>

              {/* SQL Result Table */}
              {language === "sql" && (
                <>
                  {!sqlResult && (
                    <p className="mt-3 text-[length:var(--text-small)] text-deep-foreground/50">
                      Click <span className="text-deep-foreground/85">Run Query</span> to execute against the sample tables (<span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">learners</span>, <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">problems</span>, <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">submissions</span>).
                    </p>
                  )}
                  {sqlResult?.error && (
                    <div className="mt-3 flex items-start gap-2 rounded-[0.75rem] border border-red-400/30 bg-red-500/10 p-3 text-[length:var(--text-small)] text-red-200">
                      <XCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <p className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem]">
                        {sqlResult.error}
                      </p>
                    </div>
                  )}
                  {sqlResult && !sqlResult.error && (
                    <div className="mt-3 overflow-x-auto rounded-[0.75rem] border border-deep-foreground/12 bg-black/25">
                      <table className="w-full border-collapse text-left font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem]">
                        <thead>
                          <tr className="border-b border-deep-foreground/12 bg-deep-foreground/6 text-deep-foreground/75">
                            {sqlResult.columns.map((col) => (
                              <th key={col} className="whitespace-nowrap px-3 py-2 font-medium">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sqlResult.rows.length > 0 ? (
                            sqlResult.rows.map((row, rIdx) => (
                              <tr
                                key={`row-${rIdx}-${String(row[sqlResult.columns[0]] ?? "")}`}
                                className="border-b border-deep-foreground/8 last:border-b-0 hover:bg-deep-foreground/5"
                              >
                                {sqlResult.columns.map((col) => (
                                  <td
                                    key={`${rIdx}-${col}`}
                                    className="whitespace-nowrap px-3 py-2 text-deep-foreground/90"
                                  >
                                    {String(row[col] ?? "")}
                                  </td>
                                ))}
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td
                                colSpan={sqlResult.columns.length}
                                className="px-3 py-4 text-center text-deep-foreground/50"
                              >
                                Query returned 0 rows.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sqlResult?.note && (
                    <p className="mt-2 text-[length:0.6875rem] text-deep-foreground/45">
                      {sqlResult.note}
                    </p>
                  )}
                </>
              )}

              {/* Non-SQL Output */}
              {language !== "sql" && (
                <>
                  {!runSummary && (
                    <p className="mt-3 text-[length:var(--text-small)] text-deep-foreground/50">
                      {langMeta.runtime === "live-js"
                        ? mode === "playground"
                          ? "Click Run Code to execute your JavaScript and inspect console.log() output."
                          : `Click Run Tests to check your solution against all ${challenge.testCases.length} sample cases.`
                        : `Editing in ${langMeta.label} (${langMeta.versionLabel}). Click ${runButtonLabel} to inspect sample expectations, or Save to download ${activeFileName}.`}
                    </p>
                  )}

                  {runSummary?.modeNote && (
                    <p className="mt-3 rounded-[0.75rem] bg-accent/12 px-3 py-2 text-[length:0.75rem] leading-[1.5] text-deep-foreground/80">
                      {runSummary.modeNote}
                    </p>
                  )}

                  {runSummary?.compileError && (
                    <div className="mt-3 flex items-start gap-2 rounded-[0.75rem] border border-red-400/30 bg-red-500/10 p-3 text-[length:var(--text-small)] text-red-200">
                      <XCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <p className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem]">
                        {runSummary.compileError}
                      </p>
                    </div>
                  )}

                  {runSummary && runSummary.results.length > 0 && (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {runSummary.results.map((res) => (
                        <div
                          key={res.label}
                          className={cn(
                            "min-w-0 rounded-[0.75rem] border p-3 text-[length:0.75rem]",
                            runSummary.isSamplePreview
                              ? "border-deep-foreground/15 bg-deep-foreground/5"
                              : res.passed
                                ? "border-emerald-500/25 bg-emerald-500/8"
                                : "border-red-400/30 bg-red-500/10",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-deep-foreground">{res.label}</span>
                            {runSummary.isSamplePreview ? (
                              <span className="text-[length:0.6875rem] text-deep-foreground/55">
                                Sample
                              </span>
                            ) : res.passed ? (
                              <CheckCircle2 aria-hidden="true" className="size-3.5 text-emerald-300" />
                            ) : (
                              <XCircle aria-hidden="true" className="size-3.5 text-red-300" />
                            )}
                          </div>
                          <p className="mt-1.5 break-all font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-deep-foreground/60">
                            in: {res.inputDisplay}
                          </p>
                          <p className="break-all font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-deep-foreground/85">
                            exp: {res.expectedDisplay}
                          </p>
                          <p
                            className={cn(
                              "break-all font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]",
                              runSummary.isSamplePreview
                                ? "text-deep-foreground/70"
                                : res.passed
                                  ? "text-emerald-300"
                                  : "text-red-200",
                            )}
                          >
                            {runSummary.isSamplePreview ? "sample" : "got"}: {res.actualDisplay}
                          </p>
                          {res.error && <p className="mt-1 break-words text-red-200">{res.error}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {runSummary && runSummary.logs.length > 0 && (
                    <div className="mt-3 rounded-[0.75rem] bg-black/25 p-3 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem] text-deep-foreground/85">
                      <p className="mb-1 text-deep-foreground/45">Console output</p>
                      {runSummary.logs.map((line, i) => (
                        <p key={`${i}-${line}`}>{line}</p>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Live HTML + CSS Preview Column */}
        {showSideHtmlPreview && (
          <div className="flex min-w-0 flex-col bg-black/20">
            <div className="flex items-center justify-between gap-2 border-b border-deep-foreground/10 px-4 py-2">
              <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-deep-foreground/85">
                <Eye aria-hidden="true" className="size-3.5 text-orange-300" />
                Live Browser Preview
              </div>
              <div className="flex items-center gap-1 rounded-[0.625rem] bg-deep-foreground/8 p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewViewport("desktop")}
                  aria-label="Desktop preview"
                  className={cn(
                    "cursor-pointer rounded-[0.5rem] p-1 transition-colors",
                    previewViewport === "desktop"
                      ? "bg-accent text-accent-foreground"
                      : "text-deep-foreground/55 hover:text-deep-foreground",
                  )}
                >
                  <Monitor aria-hidden="true" className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewViewport("mobile")}
                  aria-label="Mobile preview"
                  className={cn(
                    "cursor-pointer rounded-[0.5rem] p-1 transition-colors",
                    previewViewport === "mobile"
                      ? "bg-accent text-accent-foreground"
                      : "text-deep-foreground/55 hover:text-deep-foreground",
                  )}
                >
                  <Smartphone aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-stretch justify-center p-4">
              <iframe
                key={htmlRefreshKey}
                title="Live HTML and CSS preview"
                sandbox=""
                srcDoc={currentCode}
                className={cn(
                  "min-h-[26rem] rounded-[0.875rem] border border-deep-foreground/12 bg-white shadow-inner transition-all duration-300",
                  previewViewport === "mobile" ? "w-[360px] max-w-full" : "w-full",
                )}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom IDE Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-deep-foreground/10 bg-black/35 px-4 py-1.5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.6875rem] text-deep-foreground/55 sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-deep-foreground/80">
            <span className={cn("size-2 rounded-full", langMeta.dotClass)} aria-hidden="true" />
            {langMeta.label} ({langMeta.versionLabel})
          </span>
          <span>{langMeta.runtime !== "editor-only" ? "Live in browser" : "Syntax editor"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span>{lines.length} lines</span>
          <span>{fontSize}px</span>
          <span>Spaces: 2</span>
        </div>
      </div>
    </motion.div>
  );
};

export default CodeSpaceWorkbench;

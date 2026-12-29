import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Eye,
  FileCode2,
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
  LANGUAGE_MAP,
  LANGUAGES,
  PINNED_LANGUAGE_IDS,
  PLAYGROUND_TEMPLATES,
  type LanguageId,
} from "./languages";
import { runSampleSql, SAMPLE_SQL_TABLES, type SqlResult } from "./sqlEngine";
import { highlightCode } from "./syntaxHighlight";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type RunSummary = {
  durationMs: number;
  logs: string[];
  compileError?: string;
  modeNote?: string;
  isSamplePreview?: boolean;
};

const formatValue = (value: unknown): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const CodeSpaceWorkbench = () => {
  const reduce = useReducedMotion();
  const [language, setLanguage] = useState<LanguageId>("javascript");
  const [copied, setCopied] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [fontSize, setFontSize] = useState<13 | 14 | 15>(13);
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({ line: 1, col: 1 });
  const [codeByLang, setCodeByLang] = useState<Record<string, string>>({});
  const [runSummary, setRunSummary] = useState<RunSummary | null>(null);
  const [sqlResult, setSqlResult] = useState<SqlResult | null>(null);
  const [htmlRefreshKey, setHtmlRefreshKey] = useState(0);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const langMeta = LANGUAGE_MAP[language];
  const currentCode = codeByLang[language] ?? PLAYGROUND_TEMPLATES[language];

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

  const activeFileName = langMeta.fileName;

  const syncCursor = (target: HTMLTextAreaElement) => {
    const upto = target.value.slice(0, target.selectionStart);
    const split = upto.replaceAll("\r\n", "\n").split("\n");
    setCursorPos({ line: split.length, col: (split[split.length - 1]?.length ?? 0) + 1 });
  };

  const handleLanguageChange = (nextLang: LanguageId) => {
    setLanguage(nextLang);
    setRunSummary(null);
    setSqlResult(null);
    setCursorPos({ line: 1, col: 1 });
    if (nextLang === "sql") {
      const starterSql = codeByLang[nextLang] ?? PLAYGROUND_TEMPLATES.sql;
      setSqlResult(runSampleSql(starterSql));
    }
  };

  const handleCodeChange = (value: string) => {
    setCodeByLang((prev) => ({ ...prev, [language]: value }));
  };

  const handleReset = () => {
    setCodeByLang((prev) => {
      const next = { ...prev };
      delete next[language];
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
    if (!editorRef.current) return;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = editorRef.current.scrollTop;
      highlightRef.current.scrollLeft = editorRef.current.scrollLeft;
    }
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = editorRef.current.scrollTop;
    }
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
      setRunSummary({
        durationMs: 0,
        logs: [],
        isSamplePreview: true,
        modeNote: `This browser workspace executes JavaScript, HTML + CSS, and basic SQL live. ${langMeta.label} (${langMeta.versionLabel}) gives you full syntax highlighting, starter code, copy, and download (${activeFileName}) to run locally.`,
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

    try {
      const runner = new Function("console", `"use strict";\n${currentCode}`) as (
        consoleObj: typeof safeConsole,
      ) => void;
      runner(safeConsole);
      setRunSummary({
        durationMs: Math.max(0.1, Math.round((performance.now() - startTime) * 10) / 10),
        logs: logs.length > 0 ? logs : ["Executed successfully (no console.log output)."],
      });
    } catch (err) {
      setRunSummary({
        durationMs: Math.round((performance.now() - startTime) * 10) / 10,
        logs,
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
          ? "Run Code"
          : "Run Info";

  const showSqlSidebar = !focusMode && language === "sql";
  const showSideHtmlPreview = language === "htmlcss";

  const codeTypographyStyle = {
    fontSize: `${fontSize}px`,
    lineHeight: 1.65,
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="flex min-h-[calc(100svh-3.5rem-1px)] w-full flex-1 flex-col overflow-hidden bg-deep text-deep-foreground lg:h-full lg:min-h-0"
    >
      {/* Top IDE Chrome Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-deep-foreground/10 bg-deep px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-accent/85" />
          </div>

          <div className="flex min-w-0 items-center gap-2 rounded-full bg-deep-foreground/8 px-3 py-1 text-[length:var(--text-small)] text-deep-foreground/85">
            <Code2 aria-hidden="true" className="size-3.5 shrink-0 text-accent" strokeWidth={1.75} />
            <span className="truncate">codespace / {activeFileName}</span>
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
        className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-deep-foreground/10 bg-black/20 px-4 py-2 sm:px-5"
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
          "grid min-h-0 flex-1 grid-cols-1",
          showSideHtmlPreview
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
            : showSqlSidebar
              ? "lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]"
              : "grid-cols-1",
        )}
      >
        {/* SQL Schema Sidebar */}
        {showSqlSidebar && (
          <aside
            aria-label="Sample SQL tables"
            data-lenis-prevent
            className="flex min-h-0 flex-col gap-3 overflow-y-auto border-b border-deep-foreground/10 p-4 lg:border-b-0 lg:border-r"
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

        {/* Code Editor & Output Column */}
        <div
          className={cn(
            "flex min-h-0 min-w-0 flex-col",
            showSideHtmlPreview && "border-b border-deep-foreground/10 lg:border-b-0 lg:border-r",
          )}
        >
          {/* File Tab Strip & Utility Controls */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-deep-foreground/10 px-3 py-2">
            <div className="flex items-center gap-1">
              <div className="inline-flex items-center gap-1.5 rounded-[0.625rem] bg-deep-foreground/12 px-3 py-1.5 text-[length:var(--text-small)] text-deep-foreground">
                <FileCode2 aria-hidden="true" className={cn("size-3.5", langMeta.accentClass)} />
                {activeFileName}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1">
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
              {!showSideHtmlPreview && language === "sql" && (
                <button
                  type="button"
                  onClick={() => setFocusMode((f) => !f)}
                  aria-label={focusMode ? "Show tables sidebar" : "Focus editor"}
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

          {/* Code Surface with Syntax Highlight Overlay */}
          <div className="relative flex min-h-[22rem] flex-1 overflow-hidden bg-black/30 lg:min-h-0">
            <div
              ref={lineNumbersRef}
              aria-hidden="true"
              style={codeTypographyStyle}
              className="select-none overflow-hidden border-r border-deep-foreground/8 px-3 pb-8 pt-4 text-right font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-deep-foreground/30"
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
                aria-label={`${langMeta.label} code editor`}
                data-lenis-prevent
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
                className="relative z-10 h-full min-h-[22rem] w-full resize-none overflow-auto whitespace-pre bg-transparent px-4 pb-8 pt-4 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-transparent caret-deep-foreground outline-none selection:bg-accent/40 lg:min-h-0"
              />
            </div>
          </div>

          {/* Output Panel (hidden on HTML+CSS since preview lives side-by-side) */}
          {!showSideHtmlPreview && (
            <div
              data-lenis-prevent
              className="shrink-0 border-t border-deep-foreground/10 bg-deep px-4 py-3.5 sm:px-5 lg:max-h-[15rem] lg:overflow-y-auto"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-deep-foreground/85">
                  {language === "sql" ? (
                    <Database aria-hidden="true" className="size-4 text-teal-300" />
                  ) : (
                    <Terminal aria-hidden="true" className="size-4 text-accent" />
                  )}
                  {language === "sql" ? "Query Result" : "Console Output"}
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
                    <span className="rounded-full bg-deep-foreground/12 px-2.5 py-0.5 font-medium text-deep-foreground/85">
                      {runSummary.isSamplePreview ? "Editor mode" : "Ran live"}
                    </span>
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
                      Click <span className="text-deep-foreground/85">Run Query</span> to execute against the sample tables (
                      <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">learners</span>,{" "}
                      <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">problems</span>,{" "}
                      <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">submissions</span>).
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
                        ? "Click Run Code to execute your JavaScript and inspect console.log() output."
                        : `Editing in ${langMeta.label} (${langMeta.versionLabel}). Click ${runButtonLabel} for runtime details, or Save to download ${activeFileName}.`}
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
          <div className="flex min-h-0 min-w-0 flex-col bg-black/20">
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-deep-foreground/10 px-4 py-2">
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
            <div
              className={cn(
                "flex min-h-0 flex-1 items-stretch justify-center",
                previewViewport === "mobile" ? "p-4" : "p-0",
              )}
            >
              <iframe
                key={htmlRefreshKey}
                title="Live HTML and CSS preview"
                sandbox=""
                srcDoc={currentCode}
                className={cn(
                  "h-full min-h-[24rem] bg-white transition-all duration-300 lg:min-h-0",
                  previewViewport === "mobile"
                    ? "w-[360px] max-w-full rounded-[0.875rem] border border-deep-foreground/12 shadow-inner"
                    : "w-full border-0",
                )}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom IDE Status Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-deep-foreground/10 bg-black/35 px-4 py-1.5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.6875rem] text-deep-foreground/55 sm:px-5">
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

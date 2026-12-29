import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FileCode2,
  FileText,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Language = "javascript" | "typescript" | "python";
type Difficulty = "Easy" | "Medium";

type TestCase = {
  label: string;
  inputDisplay: string;
  args: unknown[];
  expected: unknown;
};

type Challenge = {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  fnName: string;
  timeComplexity: string;
  spaceComplexity: string;
  summary: string;
  prompt: string;
  examples: { input: string; output: string; note?: string }[];
  hint: string;
  starter: Record<Language, string>;
  testCases: TestCase[];
};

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
};

const LANGUAGE_META: Record<Language, { label: string; ext: string }> = {
  javascript: { label: "JavaScript", ext: "solution.js" },
  typescript: { label: "TypeScript", ext: "solution.ts" },
  python: { label: "Python", ext: "solution.py" },
};

const CHALLENGES: Challenge[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Hash Maps",
    fnName: "twoSum",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    summary: "Find two indices in an integer array whose values add up to target.",
    prompt:
      "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target. You may assume each input has exactly one valid pair, and you cannot use the same element twice.",
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        note: "nums[0] + nums[1] equals 2 + 7 = 9.",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
      },
    ],
    hint: "Store each visited number and its index inside a Map. For the current number, check whether (target - num) is already in the Map.",
    starter: {
      javascript: `function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }

  return [];
}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(nums[i], i);
  }

  return [];
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}

    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i

    return []`,
    },
    testCases: [
      {
        label: "Case 1",
        inputDisplay: "[2, 7, 11, 15], 9",
        args: [[2, 7, 11, 15], 9],
        expected: [0, 1],
      },
      {
        label: "Case 2",
        inputDisplay: "[3, 2, 4], 6",
        args: [[3, 2, 4], 6],
        expected: [1, 2],
      },
      {
        label: "Case 3",
        inputDisplay: "[3, 3], 6",
        args: [[3, 3], 6],
        expected: [0, 1],
      },
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stacks",
    fnName: "isValid",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    summary: "Check whether a string of brackets is properly nested and closed.",
    prompt:
      "Given a string s containing only the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Every opening bracket must be closed by the same type of bracket in the correct order.",
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    hint: "Push opening brackets onto a stack. When you see a closing bracket, pop the top item and verify it matches the expected pair.",
    starter: {
      javascript: `function isValid(s) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }

  return stack.length === 0;
}`,
      typescript: `function isValid(s: string): boolean {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }

  return stack.length === 0;
}`,
      python: `def is_valid(s: str) -> bool:
    stack: list[str] = []
    pairs = {")": "(", "]": "[", "}": "{"}

    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)

    return len(stack) == 0`,
    },
    testCases: [
      { label: "Case 1", inputDisplay: '"()[]{}"', args: ["()[]{}"], expected: true },
      { label: "Case 2", inputDisplay: '"({[]})"', args: ["({[]})"], expected: true },
      { label: "Case 3", inputDisplay: '"(]"', args: ["(]"], expected: false },
    ],
  },
  {
    id: "binary-search",
    title: "Binary Search",
    difficulty: "Easy",
    category: "Search",
    fnName: "search",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    summary: "Locate a target value inside a sorted array in logarithmic time.",
    prompt:
      "Given an array of integers nums sorted in ascending order and an integer target, return its index if found. Otherwise return -1. Aim for O(log n) runtime complexity.",
    examples: [
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 9", output: "4" },
      { input: "nums = [-1, 0, 3, 5, 9, 12], target = 2", output: "-1" },
    ],
    hint: "Maintain left and right pointers. Compare nums[mid] against target and shrink the search window by half each iteration.",
    starter: {
      javascript: `function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
      typescript: `function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
      python: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
    },
    testCases: [
      {
        label: "Case 1",
        inputDisplay: "[-1, 0, 3, 5, 9, 12], 9",
        args: [[-1, 0, 3, 5, 9, 12], 9],
        expected: 4,
      },
      {
        label: "Case 2",
        inputDisplay: "[-1, 0, 3, 5, 9, 12], 2",
        args: [[-1, 0, 3, 5, 9, 12], 2],
        expected: -1,
      },
      {
        label: "Case 3",
        inputDisplay: "[5], 5",
        args: [[5], 5],
        expected: 0,
      },
    ],
  },
  {
    id: "group-anagrams",
    title: "Group Anagrams",
    difficulty: "Medium",
    category: "Strings",
    fnName: "groupAnagrams",
    timeComplexity: "O(n · k log k)",
    spaceComplexity: "O(n · k)",
    summary: "Bucket words that share the exact same letters into grouped arrays.",
    prompt:
      "Given an array of strings strs, group the anagrams together. Return an array of string groups. Order of groups and words inside groups does not affect acceptance.",
    examples: [
      {
        input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
        output: '[["ate","eat","tea"],["bat"],["nat","tan"]]',
      },
    ],
    hint: "Sort the characters of each word to build a canonical key, then append the word to the array stored under that key in a Map.",
    starter: {
      javascript: `function groupAnagrams(strs) {
  const groups = new Map();

  for (const word of strs) {
    const key = word.split("").sort().join("");
    const bucket = groups.get(key) ?? [];
    bucket.push(word);
    groups.set(key, bucket);
  }

  return Array.from(groups.values());
}`,
      typescript: `function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of strs) {
    const key = word.split("").sort().join("");
    const bucket = groups.get(key) ?? [];
    bucket.push(word);
    groups.set(key, bucket);
  }

  return Array.from(groups.values());
}`,
      python: `def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups: dict[str, list[str]] = {}

    for word in strs:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)

    return list(groups.values())`,
    },
    testCases: [
      {
        label: "Case 1",
        inputDisplay: '["eat","tea","tan","ate","nat","bat"]',
        args: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["ate", "eat", "tea"], ["nat", "tan"], ["bat"]],
      },
      {
        label: "Case 2",
        inputDisplay: '[""]',
        args: [[""]],
        expected: [[""]],
      },
      {
        label: "Case 3",
        inputDisplay: '["a"]',
        args: [["a"]],
        expected: [["a"]],
      },
    ],
  },
];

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
  const [challengeId, setChallengeId] = useState<string>(CHALLENGES[0].id);
  const [language, setLanguage] = useState<Language>("javascript");
  const [activeTab, setActiveTab] = useState<"code" | "notes">("code");
  const [showHint, setShowHint] = useState(false);
  const [copied, setCopied] = useState(false);
  const [codeByKey, setCodeByKey] = useState<Record<string, string>>({});
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [runSummary, setRunSummary] = useState<RunSummary | null>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const challenge = useMemo(
    () => CHALLENGES.find((item) => item.id === challengeId) ?? CHALLENGES[0],
    [challengeId],
  );

  const codeKey = `${challenge.id}:${language}`;
  const currentCode = codeByKey[codeKey] ?? challenge.starter[language];
  const currentNotes = notesById[challenge.id] ?? buildNotesTemplate(challenge);
  const lineCount = useMemo(
    () => Math.max(18, currentCode.split(/\r?\n/).length),
    [currentCode],
  );

  const handleSelectChallenge = (id: string) => {
    setChallengeId(id);
    setShowHint(false);
    setRunSummary(null);
    setActiveTab("code");
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    setRunSummary(null);
    setActiveTab("code");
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

  const handleEditorKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Tab") return;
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
      }
    });
  };

  const handleRun = () => {
    if (language !== "javascript") {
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
        modeNote: `Preview runner executes JavaScript live in the browser. ${LANGUAGE_META[language].label} shows sample expected outputs only — edits are not executed. Switch to JavaScript to run your code live.`,
      });
      return;
    }

    const logs: string[] = [];
    const safeConsole = {
      log: (...args: unknown[]) => {
        logs.push(args.map((a) => (typeof a === "string" ? a : formatValue(a))).join(" "));
      },
    };

    const startTime = performance.now();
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

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
      className="flex min-h-[calc(100svh-7.25rem)] flex-1 flex-col overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] ring-1 ring-deep-foreground/10"
    >
      {/* Top IDE Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-deep-foreground/10 bg-deep px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-deep-foreground/20" />
            <div className="size-2.5 rounded-full bg-accent/80" />
          </div>
          <div className="flex min-w-0 items-center gap-2 rounded-full bg-deep-foreground/8 px-3 py-1 text-[length:var(--text-small)] text-deep-foreground/85">
            <Code2 aria-hidden="true" className="size-3.5 shrink-0 text-accent" strokeWidth={1.75} />
            <span className="truncate">growthmind-codespace / {challenge.id}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-[0.75rem] bg-deep-foreground/8 p-0.5" role="tablist" aria-label="Language">
            {(Object.keys(LANGUAGE_META) as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={language === lang}
                onClick={() => handleLanguageChange(lang)}
                className={cn(
                  "cursor-pointer rounded-[0.625rem] px-3 py-1 text-[length:var(--text-small)] transition-colors duration-200",
                  language === lang
                    ? "bg-accent text-accent-foreground"
                    : "text-deep-foreground/65 hover:text-deep-foreground",
                )}
              >
                {LANGUAGE_META[lang].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRun}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[0.75rem] bg-accent px-4 py-1.5 text-[length:var(--text-small)] font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
          >
            <Play aria-hidden="true" className="size-3.5 fill-current" />
            Run Tests
          </button>
        </div>
      </div>

      {/* Main 3-column / responsive Workbench */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,14rem)_minmax(0,19rem)_minmax(0,1fr)]">
        {/* Challenge List */}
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
                    <p className="truncate text-[length:var(--text-small)] font-medium">{item.title}</p>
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

        {/* Problem Statement */}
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
                <p className="text-[color-mix(in_srgb,var(--accent)_35%,var(--deep-foreground))]">Output: {ex.output}</p>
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

        {/* Editor & Terminal */}
        <div className="flex min-w-0 flex-col">
          {/* File Tab Strip */}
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
                <FileCode2 aria-hidden="true" className="size-3.5 text-accent" />
                {LANGUAGE_META[language].ext}
              </button>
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
            </div>

            {activeTab === "code" && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[0.625rem] px-2.5 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="size-3.5 text-accent" />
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
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[0.625rem] px-2.5 py-1 text-[length:0.75rem] text-deep-foreground/65 transition-colors hover:bg-deep-foreground/8 hover:text-deep-foreground"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* Code / Notes Surface */}
          {activeTab === "code" ? (
            <div className="flex min-h-[24rem] flex-1 overflow-auto bg-black/25">
              <div
                aria-hidden="true"
                className="select-none border-r border-deep-foreground/8 px-3 pb-8 pt-4 text-right font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.8125rem] leading-[1.65] text-deep-foreground/30"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                ref={editorRef}
                aria-label={`${challenge.title} ${LANGUAGE_META[language].label} editor`}
                value={currentCode}
                rows={lineCount}
                wrap="off"
                onChange={(e) => handleCodeChange(e.target.value)}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                className="min-h-[24rem] w-full flex-1 resize-none overflow-auto whitespace-pre bg-transparent px-4 pb-8 pt-4 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.8125rem] leading-[1.65] text-deep-foreground outline-none selection:bg-accent/40"
              />
            </div>
          ) : (
            <textarea
              aria-label={`${challenge.title} study notes`}
              value={currentNotes}
              onChange={(e) =>
                setNotesById((prev) => ({ ...prev, [challenge.id]: e.target.value }))
              }
              className="min-h-[24rem] w-full flex-1 resize-none bg-black/25 p-5 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.8125rem] leading-[1.65] text-deep-foreground/90 outline-none"
            />
          )}

          {/* Output / Test Runner Panel */}
          <div className="border-t border-deep-foreground/10 bg-deep p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[length:var(--text-small)] font-medium text-deep-foreground/85">
                <Terminal aria-hidden="true" className="size-4 text-accent" />
                Test Output
              </div>
              {runSummary && !runSummary.compileError && (
                <div className="flex items-center gap-3 text-[length:0.75rem]">
                  {runSummary.isSamplePreview ? (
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

            {!runSummary && (
              <p className="mt-3 text-[length:var(--text-small)] text-deep-foreground/50">
                Click <span className="text-deep-foreground/85">Run Tests</span> to check your solution against all {challenge.testCases.length} sample cases. Add <span className="font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace]">console.log()</span> lines in JavaScript to inspect values.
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
              <div className="mt-3 rounded-[0.75rem] bg-black/25 p-3 font-[ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[length:0.75rem] text-deep-foreground/80">
                <p className="mb-1 text-deep-foreground/45">Console output</p>
                {runSummary.logs.map((line, i) => (
                  <p key={`${i}-${line}`}>{line}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CodeSpaceWorkbench;

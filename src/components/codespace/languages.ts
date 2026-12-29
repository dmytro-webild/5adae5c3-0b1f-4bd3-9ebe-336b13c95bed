export type LanguageId =
  | "javascript"
  | "typescript"
  | "htmlcss"
  | "python"
  | "java"
  | "cpp"
  | "c"
  | "rust"
  | "go"
  | "sql"
  | "csharp"
  | "kotlin"
  | "swift"
  | "lua";

export type LanguageCategory = "Web" | "Systems" | "Backend & Mobile" | "Data";

export type RuntimeMode = "live-js" | "live-html" | "live-sql" | "editor-only";

export type LanguageMeta = {
  id: LanguageId;
  label: string;
  short: string;
  badge: string;
  fileName: string;
  ext: string;
  category: LanguageCategory;
  runtime: RuntimeMode;
  runtimeLabel: string;
  accentClass: string;
  dotClass: string;
  description: string;
  versionLabel: string;
  pinnedDefault?: boolean;
};

export const LANGUAGE_CATEGORIES: LanguageCategory[] = [
  "Web",
  "Systems",
  "Backend & Mobile",
  "Data",
];

export const LANGUAGES: LanguageMeta[] = [
  {
    id: "javascript",
    label: "JavaScript",
    short: "JS",
    badge: "JS",
    fileName: "solution.js",
    ext: "js",
    category: "Web",
    runtime: "live-js",
    runtimeLabel: "Live Run",
    accentClass: "text-amber-300",
    dotClass: "bg-amber-300",
    description: "Browser-native scripting with live tests and console output.",
    versionLabel: "ES2023",
    pinnedDefault: true,
  },
  {
    id: "typescript",
    label: "TypeScript",
    short: "TS",
    badge: "TS",
    fileName: "solution.ts",
    ext: "ts",
    category: "Web",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-sky-300",
    dotClass: "bg-sky-300",
    description: "Strongly typed JavaScript for scalable apps and interviews.",
    versionLabel: "TS 5.x",
  },
  {
    id: "htmlcss",
    label: "HTML + CSS",
    short: "HTML",
    badge: "</>",
    fileName: "index.html",
    ext: "html",
    category: "Web",
    runtime: "live-html",
    runtimeLabel: "Live Preview",
    accentClass: "text-orange-300",
    dotClass: "bg-orange-300",
    description: "Markup and styling rendered live inside the preview pane.",
    versionLabel: "HTML5",
    pinnedDefault: true,
  },
  {
    id: "python",
    label: "Python",
    short: "PY",
    badge: "PY",
    fileName: "solution.py",
    ext: "py",
    category: "Web",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-emerald-300",
    dotClass: "bg-emerald-300",
    description: "Clean, readable syntax for algorithms, automation, and AI.",
    versionLabel: "3.12",
    pinnedDefault: true,
  },
  {
    id: "lua",
    label: "Lua",
    short: "Lua",
    badge: "LUA",
    fileName: "solution.lua",
    ext: "lua",
    category: "Web",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-indigo-300",
    dotClass: "bg-indigo-300",
    description: "Lightweight embedded scripting used in games and tooling.",
    versionLabel: "5.4",
  },
  {
    id: "cpp",
    label: "C++",
    short: "C++",
    badge: "C++",
    fileName: "solution.cpp",
    ext: "cpp",
    category: "Systems",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-blue-300",
    dotClass: "bg-blue-300",
    description: "High-performance STL code favored in competitive programming.",
    versionLabel: "C++20",
    pinnedDefault: true,
  },
  {
    id: "c",
    label: "C",
    short: "C",
    badge: "C",
    fileName: "solution.c",
    ext: "c",
    category: "Systems",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-slate-300",
    dotClass: "bg-slate-300",
    description: "Low-level systems foundations, pointers, and memory control.",
    versionLabel: "C17",
  },
  {
    id: "rust",
    label: "Rust",
    short: "Rust",
    badge: "RS",
    fileName: "solution.rs",
    ext: "rs",
    category: "Systems",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-orange-400",
    dotClass: "bg-orange-400",
    description: "Memory-safe systems programming with zero-cost abstractions.",
    versionLabel: "1.8x",
    pinnedDefault: true,
  },
  {
    id: "go",
    label: "Go",
    short: "Go",
    badge: "GO",
    fileName: "main.go",
    ext: "go",
    category: "Systems",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-cyan-300",
    dotClass: "bg-cyan-300",
    description: "Simple, fast concurrency for cloud services and APIs.",
    versionLabel: "1.23",
    pinnedDefault: true,
  },
  {
    id: "java",
    label: "Java",
    short: "Java",
    badge: "JV",
    fileName: "Solution.java",
    ext: "java",
    category: "Backend & Mobile",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-rose-300",
    dotClass: "bg-rose-300",
    description: "Object-oriented standard for backend systems and interviews.",
    versionLabel: "JDK 21",
    pinnedDefault: true,
  },
  {
    id: "csharp",
    label: "C#",
    short: "C#",
    badge: "C#",
    fileName: "Solution.cs",
    ext: "cs",
    category: "Backend & Mobile",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-violet-300",
    dotClass: "bg-violet-300",
    description: "Modern typed language for .NET backends and Unity.",
    versionLabel: ".NET 9",
  },
  {
    id: "kotlin",
    label: "Kotlin",
    short: "KT",
    badge: "KT",
    fileName: "Solution.kt",
    ext: "kt",
    category: "Backend & Mobile",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-purple-300",
    dotClass: "bg-purple-300",
    description: "Concise JVM language powering modern Android apps.",
    versionLabel: "2.0",
  },
  {
    id: "swift",
    label: "Swift",
    short: "Swift",
    badge: "SW",
    fileName: "Solution.swift",
    ext: "swift",
    category: "Backend & Mobile",
    runtime: "editor-only",
    runtimeLabel: "Editor",
    accentClass: "text-red-300",
    dotClass: "bg-red-300",
    description: "Expressive, safe programming for iOS and macOS apps.",
    versionLabel: "Swift 6",
  },
  {
    id: "sql",
    label: "SQL",
    short: "SQL",
    badge: "SQL",
    fileName: "query.sql",
    ext: "sql",
    category: "Data",
    runtime: "live-sql",
    runtimeLabel: "Live SQL",
    accentClass: "text-teal-300",
    dotClass: "bg-teal-300",
    description: "Query sample tables live with SELECT, WHERE, ORDER BY, and LIMIT.",
    versionLabel: "SQLite-like",
    pinnedDefault: true,
  },
];

export const LANGUAGE_MAP: Record<LanguageId, LanguageMeta> = LANGUAGES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<LanguageId, LanguageMeta>,
);

export const PINNED_LANGUAGE_IDS: LanguageId[] = LANGUAGES.filter((l) => l.pinnedDefault).map(
  (l) => l.id,
);

export const PLAYGROUND_TEMPLATES: Record<LanguageId, string> = {
  javascript: `// GrowthMind CodeSpace — JavaScript Playground
const languages = ["JavaScript", "Python", "Java", "C++", "Rust", "Go", "SQL"];

const topPicks = languages
  .filter((name) => name.length <= 6)
  .map((name) => name.toUpperCase());

console.log("Total languages:", languages.length);
console.log("Short names:", topPicks);`,
  typescript: [
    "// GrowthMind CodeSpace — TypeScript Playground",
    "type Lesson = {",
    "  title: string;",
    "  minutes: number;",
    "  done: boolean;",
    "};",
    "",
    "const plan: Lesson[] = [",
    '  { title: "Arrays & Hashing", minutes: 35, done: true },',
    '  { title: "Two Pointers", minutes: 25, done: false },',
    "];",
    "",
    "const remaining = plan",
    "  .filter((item) => !item.done)",
    "  .reduce((sum, item) => sum + item.minutes, 0);",
    "",
    'console.log("Minutes left:", remaining);',
  ].join("\n"),
  htmlcss: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: radial-gradient(circle at top left, #172554, #020617 65%);
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .panel {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      border-radius: 22px;
      background: rgba(15, 23, 42, 0.82);
      border: 1px solid rgba(148, 163, 184, 0.2);
      backdrop-filter: blur(12px);
    }
    .tag {
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #60a5fa;
    }
    h1 { margin-top: 10px; font-size: 28px; letter-spacing: -0.03em; }
    p { margin-top: 10px; color: #94a3b8; font-size: 14px; line-height: 1.6; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
    .chip {
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 12px;
      background: rgba(37, 99, 235, 0.18);
      border: 1px solid rgba(96, 165, 250, 0.3);
      color: #bfdbfe;
    }
  </style>
</head>
<body>
  <section class="panel">
    <div class="tag">Live HTML + CSS Sandbox</div>
    <h1>Build right in your browser</h1>
    <p>Edit the markup or CSS on the left and watch this preview refresh instantly.</p>
    <div class="chips">
      <span class="chip">Flexbox</span>
      <span class="chip">CSS Grid</span>
      <span class="chip">Gradients</span>
      <span class="chip">Cards</span>
    </div>
  </section>
</body>
</html>`,
  python: `# GrowthMind CodeSpace — Python Playground
tracks = {
    "DSA": 42,
    "Backend": 18,
    "Frontend": 26,
}

total = sum(tracks.values())
print(f"Completed lessons: {total}")

for name, count in sorted(tracks.items(), key=lambda item: -item[1]):
    print(f" - {name}: {count}")`,
  java: `// GrowthMind CodeSpace — Java Playground
import java.util.List;

public class Solution {
    public static void main(String[] args) {
        List<String> topics = List.of("Arrays", "Trees", "Graphs", "DP");
        topics.stream()
              .map(String::toUpperCase)
              .forEach(System.out::println);
    }
}`,
  cpp: [
    "// GrowthMind CodeSpace — C++20 Playground",
    "#include <iostream>",
    "#include <vector>",
    "",
    "int main() {",
    "    std::vector<int> scores = {78, 86, 91, 95};",
    "    int sum = 0;",
    "",
    "    for (int s : scores) sum += s;",
    '    std::cout << "Average score: " << (sum / scores.size()) << std::endl;',
    "    return 0;",
    "}",
  ].join("\n"),
  c: [
    "/* GrowthMind CodeSpace — C17 Playground */",
    "#include <stdio.h>",
    "",
    "int main(void) {",
    "    int values[] = {10, 20, 30, 40};",
    "    int count = (int)(sizeof(values) / sizeof(values[0]));",
    "    int total = 0;",
    "",
    "    for (int i = 0; i < count; i++) {",
    "        total += values[i];",
    "    }",
    "",
    '    printf("Total: %d\\n", total);',
    "    return 0;",
    "}",
  ].join("\n"),
  rust: `// GrowthMind CodeSpace — Rust Playground
fn main() {
    let items = vec!["ownership", "borrowing", "lifetimes"];

    for (index, topic) in items.iter().enumerate() {
        println!("{}. {}", index + 1, topic);
    }
}`,
  go: [
    "// GrowthMind CodeSpace — Go Playground",
    "package main",
    "",
    'import "fmt"',
    "",
    "func main() {",
    '	steps := []string{"Plan", "Code", "Test", "Ship"}',
    "	for i, step := range steps {",
    '		fmt.Println(i+1, step)',
    "	}",
    "}",
  ].join("\n"),
  csharp: `// GrowthMind CodeSpace — C# Playground
using System;
using System.Linq;

public class Solution {
    public static void Main() {
        int[] nums = { 3, 6, 9, 12 };
        Console.WriteLine($"Sum: {nums.Sum()}");
    }
}`,
  kotlin: [
    "// GrowthMind CodeSpace — Kotlin Playground",
    "fun main() {",
    '    val modules = listOf("Coroutines", "Compose", "Ktor")',
    "    modules.forEachIndexed { i, name ->",
    '        println((i + 1).toString() + ". " + name)',
    "    }",
    "}",
  ].join("\n"),
  swift: [
    "// GrowthMind CodeSpace — Swift Playground",
    'let skills = ["SwiftUI", "Concurrency", "Testing"]',
    "",
    "for (idx, skill) in skills.enumerated() {",
    '    print(idx + 1, skill)',
    "}",
  ].join("\n"),
  lua: `-- GrowthMind CodeSpace — Lua Playground
local stack = { "Lua", "Python", "Rust", "Go" }

for i, lang in ipairs(stack) do
  print(string.format("%d. %s", i, lang))
end`,
  sql: `-- Try querying sample tables: learners, problems, submissions
SELECT id, name, track, solved, score
FROM learners
WHERE score >= 85
ORDER BY score DESC
LIMIT 5;`,
};

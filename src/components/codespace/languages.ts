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

export type Difficulty = "Easy" | "Medium";

export type TestCase = {
  label: string;
  inputDisplay: string;
  args: unknown[];
  expected: unknown;
};

export type Challenge = {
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
  starter: Record<LanguageId, string>;
  testCases: TestCase[];
};

const htmlCardTemplate = (title: string, badge: string, inputText: string, outputText: string, idea: string) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0b1120;
      color: #e2e8f0;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 20px;
    }
    .card {
      width: 100%;
      max-width: 440px;
      background: linear-gradient(145deg, #13203b, #0f172a);
      border: 1px solid rgba(96, 165, 250, 0.28);
      border-radius: 18px;
      padding: 22px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      color: #93c5fd;
      background: rgba(37, 99, 235, 0.2);
      border: 1px solid rgba(96, 165, 250, 0.35);
    }
    h2 { margin-top: 12px; font-size: 20px; letter-spacing: -0.02em; }
    p { margin-top: 8px; font-size: 13px; line-height: 1.6; color: #94a3b8; }
    .io {
      margin-top: 16px;
      padding: 12px 14px;
      border-radius: 12px;
      background: rgba(2, 6, 23, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.16);
      font-family: ui-monospace, monospace;
      font-size: 12px;
      line-height: 1.7;
    }
    .out { color: #34d399; }
    button {
      margin-top: 16px;
      padding: 9px 16px;
      border: 0;
      border-radius: 10px;
      background: #2563eb;
      color: #eff6ff;
      font-size: 13px;
      font-weight: 500;
    }
  </style>
</head>
<body>
  <article class="card">
    <span class="badge">${badge}</span>
    <h2>${title}</h2>
    <p>${idea}</p>
    <div class="io">
      <div>Input:  ${inputText}</div>
      <div class="out">Output: ${outputText}</div>
    </div>
    <button type="button">Edit HTML &amp; CSS to customize</button>
  </article>
</body>
</html>`;

export const CHALLENGES: Challenge[] = [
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
      java: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }

        return new int[] {};
    }
}`,
      cpp: `#include <unordered_map>
#include <vector>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            return { seen[complement], i };
        }
        seen[nums[i]] = i;
    }

    return {};
}`,
      c: `#include <stdlib.h>

int* twoSum(const int* nums, int size, int target, int* returnSize) {
    *returnSize = 0;

    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            if (nums[i] + nums[j] == target) {
                int* pair = malloc(2 * sizeof(int));
                pair[0] = i;
                pair[1] = j;
                *returnSize = 2;
                return pair;
            }
        }
    }

    return NULL;
}`,
      rust: `use std::collections::HashMap;

pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
    let mut seen: HashMap<i32, usize> = HashMap::new();

    for (i, &num) in nums.iter().enumerate() {
        let complement = target - num;
        if let Some(&prev_idx) = seen.get(&complement) {
            return vec![prev_idx as i32, i as i32];
        }
        seen.insert(num, i);
    }

    vec![]
}`,
      go: `package main

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int)

	for i, num := range nums {
		complement := target - num
		if prevIdx, ok := seen[complement]; ok {
			return []int{prevIdx, i}
		}
		seen[num] = i
	}

	return []int{}
}`,
      csharp: `using System.Collections.Generic;

public class Solution {
    public int[] TwoSum(int[] nums, int target) {
        var seen = new Dictionary<int, int>();

        for (int i = 0; i < nums.Length; i++) {
            int complement = target - nums[i];
            if (seen.TryGetValue(complement, out int prevIdx)) {
                return new[] { prevIdx, i };
            }
            seen[nums[i]] = i;
        }

        return new int[0];
    }
}`,
      kotlin: `fun twoSum(nums: IntArray, target: Int): IntArray {
    val seen = mutableMapOf<Int, Int>()

    for (i in nums.indices) {
        val complement = target - nums[i]
        val prevIdx = seen[complement]
        if (prevIdx != null) {
            return intArrayOf(prevIdx, i)
        }
        seen[nums[i]] = i
    }

    return intArrayOf()
}`,
      swift: `func twoSum(_ nums: [Int], _ target: Int) -> [Int] {
    var seen: [Int: Int] = [:]

    for (i, num) in nums.enumerated() {
        let complement = target - num
        if let prevIdx = seen[complement] {
            return [prevIdx, i]
        }
        seen[num] = i
    }

    return []
}`,
      lua: `local function twoSum(nums, target)
  local seen = {}

  for i, num in ipairs(nums) do
    local complement = target - num
    if seen[complement] ~= nil then
      return { seen[complement], i }
    end
    seen[num] = i
  end

  return {}
end

return twoSum`,
      sql: `-- Query sample learners who solved Two Sum
SELECT id, name, track, solved, score
FROM learners
WHERE track = 'DSA'
ORDER BY score DESC
LIMIT 5;`,
      htmlcss: htmlCardTemplate(
        "Two Sum Visualizer",
        "Hash Map · O(n)",
        "nums = [2, 7, 11, 15], target = 9",
        "[0, 1]",
        "Track visited values in a hash map so each complement lookup takes constant time.",
      ),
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
      java: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;

class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');

        for (char ch : s.toCharArray()) {
            if (pairs.containsKey(ch)) {
                if (stack.isEmpty() || stack.pop() != pairs.get(ch)) {
                    return false;
                }
            } else {
                stack.push(ch);
            }
        }

        return stack.isEmpty();
    }
}`,
      cpp: `#include <stack>
#include <string>
#include <unordered_map>

bool isValid(const std::string& s) {
    std::stack<char> st;
    std::unordered_map<char, char> pairs = {
        {')', '('}, {']', '['}, {'}', '{'}
    };

    for (char ch : s) {
        if (pairs.count(ch)) {
            if (st.empty() || st.top() != pairs[ch]) return false;
            st.pop();
        } else {
            st.push(ch);
        }
    }

    return st.empty();
}`,
      c: `#include <stdbool.h>
#include <string.h>

bool isValid(const char* s) {
    int n = (int)strlen(s);
    char stack[n + 1];
    int top = -1;

    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch == '(' || ch == '[' || ch == '{') {
            stack[++top] = ch;
        } else {
            if (top < 0) return false;
            char open = stack[top--];
            if ((ch == ')' && open != '(') ||
                (ch == ']' && open != '[') ||
                (ch == '}' && open != '{')) {
                return false;
            }
        }
    }

    return top == -1;
}`,
      rust: `pub fn is_valid(s: String) -> bool {
    let mut stack: Vec<char> = Vec::new();

    for ch in s.chars() {
        match ch {
            '(' | '[' | '{' => stack.push(ch),
            ')' => if stack.pop() != Some('(') { return false; },
            ']' => if stack.pop() != Some('[') { return false; },
            '}' => if stack.pop() != Some('{') { return false; },
            _ => return false,
        }
    }

    stack.is_empty()
}`,
      go: `package main

func isValid(s string) bool {
	stack := make([]rune, 0, len(s))
	pairs := map[rune]rune{')': '(', ']': '[', '}': '{'}

	for _, ch := range s {
		if open, isClose := pairs[ch]; isClose {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false
			}
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, ch)
		}
	}

	return len(stack) == 0
}`,
      csharp: `using System.Collections.Generic;

public class Solution {
    public bool IsValid(string s) {
        var stack = new Stack<char>();
        var pairs = new Dictionary<char, char> {
            { ')', '(' }, { ']', '[' }, { '}', '{' }
        };

        foreach (char ch in s) {
            if (pairs.TryGetValue(ch, out char open)) {
                if (stack.Count == 0 || stack.Pop() != open) return false;
            } else {
                stack.Push(ch);
            }
        }

        return stack.Count == 0;
    }
}`,
      kotlin: `fun isValid(s: String): Boolean {
    val stack = ArrayDeque<Char>()
    val pairs = mapOf(')' to '(', ']' to '[', '}' to '{')

    for (ch in s) {
        val open = pairs[ch]
        if (open != null) {
            if (stack.isEmpty() || stack.removeLast() != open) return false
        } else {
            stack.addLast(ch)
        }
    }

    return stack.isEmpty()
}`,
      swift: `func isValid(_ s: String) -> Bool {
    var stack: [Character] = []
    let pairs: [Character: Character] = [")": "(", "]": "[", "}": "{"]

    for ch in s {
        if let open = pairs[ch] {
            if stack.popLast() != open { return false }
        } else {
            stack.append(ch)
        }
    }

    return stack.isEmpty
}`,
      lua: `local function isValid(s)
  local stack = {}
  local pairs = { [")"] = "(", ["]"] = "[", ["}"] = "{" }

  for i = 1, #s do
    local ch = s:sub(i, i)
    if pairs[ch] then
      if table.remove(stack) ~= pairs[ch] then
        return false
      end
    else
      table.insert(stack, ch)
    end
  end

  return #stack == 0
end

return isValid`,
      sql: `-- List all open practice problems sorted by difficulty
SELECT id, title, difficulty, category, acceptance
FROM problems
ORDER BY acceptance DESC;`,
      htmlcss: htmlCardTemplate(
        "Valid Parentheses",
        "Stack · O(n)",
        's = "({[]})"',
        "true",
        "Push each opening symbol onto a stack and verify every closing symbol matches the top entry.",
      ),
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
      java: `class Solution {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;
    }
}`,
      cpp: `#include <vector>

int search(const std::vector<int>& nums, int target) {
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      c: `int search(const int* nums, int size, int target) {
    int left = 0;
    int right = size - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      rust: `pub fn search(nums: Vec<i32>, target: i32) -> i32 {
    let mut left: i32 = 0;
    let mut right: i32 = nums.len() as i32 - 1;

    while left <= right {
        let mid = left + (right - left) / 2;
        let val = nums[mid as usize];
        if val == target {
            return mid;
        } else if val < target {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    -1
}`,
      go: `package main

func search(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return -1
}`,
      csharp: `public class Solution {
    public int Search(int[] nums, int target) {
        int left = 0;
        int right = nums.Length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;
    }
}`,
      kotlin: `fun search(nums: IntArray, target: Int): Int {
    var left = 0
    var right = nums.lastIndex

    while (left <= right) {
        val mid = left + (right - left) / 2
        when {
            nums[mid] == target -> return mid
            nums[mid] < target -> left = mid + 1
            else -> right = mid - 1
        }
    }

    return -1
}`,
      swift: `func search(_ nums: [Int], _ target: Int) -> Int {
    var left = 0
    var right = nums.count - 1

    while left <= right {
        let mid = left + (right - left) / 2
        if nums[mid] == target { return mid }
        if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1
}`,
      lua: `local function search(nums, target)
  local left, right = 1, #nums

  while left <= right do
    local mid = math.floor((left + right) / 2)
    if nums[mid] == target then return mid end
    if nums[mid] < target then
      left = mid + 1
    else
      right = mid - 1
    end
  end

  return -1
end

return search`,
      sql: `-- Find passed submissions faster than 30 ms
SELECT id, learner, problem, language, runtime_ms
FROM submissions
WHERE status = 'Accepted' AND runtime_ms < 30
ORDER BY runtime_ms ASC;`,
      htmlcss: htmlCardTemplate(
        "Binary Search",
        "Divide & Conquer · O(log n)",
        "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        "4",
        "Split the sorted range in half on every step until left crosses right or the target is found.",
      ),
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
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();

        for (String word : strs) {
            char[] chars = word.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
        }

        return new ArrayList<>(groups.values());
    }
}`,
      cpp: `#include <algorithm>
#include <string>
#include <unordered_map>
#include <vector>

std::vector<std::vector<std::string>> groupAnagrams(const std::vector<std::string>& strs) {
    std::unordered_map<std::string, std::vector<std::string>> groups;

    for (const auto& word : strs) {
        std::string key = word;
        std::sort(key.begin(), key.end());
        groups[key].push_back(word);
    }

    std::vector<std::vector<std::string>> result;
    for (auto& [_, bucket] : groups) {
        result.push_back(std::move(bucket));
    }
    return result;
}`,
      c: `/* C version sketch: sort each string into a canonical key
 * and bucket matching words inside a hash table or sorted array.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmpChar(const void* a, const void* b) {
    return (*(const char*)a - *(const char*)b);
}

void makeAnagramKey(const char* word, char* outKey) {
    strcpy(outKey, word);
    qsort(outKey, strlen(outKey), sizeof(char), cmpChar);
}`,
      rust: `use std::collections::HashMap;

pub fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>> {
    let mut groups: HashMap<Vec<u8>, Vec<String>> = HashMap::new();

    for word in strs {
        let mut key = word.as_bytes().to_vec();
        key.sort_unstable();
        groups.entry(key).or_default().push(word);
    }

    groups.into_values().collect()
}`,
      go: `package main

import "sort"

func groupAnagrams(strs []string) [][]string {
	groups := make(map[string][]string)

	for _, word := range strs {
		chars := []byte(word)
		sort.Slice(chars, func(i, j int) bool { return chars[i] < chars[j] })
		key := string(chars)
		groups[key] = append(groups[key], word)
	}

	result := make([][]string, 0, len(groups))
	for _, bucket := range groups {
		result = append(result, bucket)
	}
	return result
}`,
      csharp: `using System;
using System.Collections.Generic;
using System.Linq;

public class Solution {
    public IList<IList<string>> GroupAnagrams(string[] strs) {
        var groups = new Dictionary<string, List<string>>();

        foreach (string word in strs) {
            char[] chars = word.ToCharArray();
            Array.Sort(chars);
            string key = new string(chars);
            if (!groups.ContainsKey(key)) groups[key] = new List<string>();
            groups[key].Add(word);
        }

        return groups.Values.Cast<IList<string>>().ToList();
    }
}`,
      kotlin: `fun groupAnagrams(strs: Array<String>): List<List<String>> {
    val groups = mutableMapOf<String, MutableList<String>>()

    for (word in strs) {
        val key = word.toCharArray().sorted().joinToString("")
        groups.getOrPut(key) { mutableListOf() }.add(word)
    }

    return groups.values.toList()
}`,
      swift: `func groupAnagrams(_ strs: [String]) -> [[String]] {
    var groups: [String: [String]] = [:]

    for word in strs {
        let key = String(word.sorted())
        groups[key, default: []].append(word)
    }

    return Array(groups.values)
}`,
      lua: `local function groupAnagrams(strs)
  local groups = {}

  for _, word in ipairs(strs) do
    local chars = {}
    for i = 1, #word do chars[i] = word:sub(i, i) end
    table.sort(chars)
    local key = table.concat(chars)
    groups[key] = groups[key] or {}
    table.insert(groups[key], word)
  end

  local result = {}
  for _, bucket in pairs(groups) do
    table.insert(result, bucket)
  end
  return result
end

return groupAnagrams`,
      sql: `-- Count accepted submissions per language
SELECT language, COUNT(*) AS total_runs
FROM submissions
WHERE status = 'Accepted'
GROUP BY language
ORDER BY total_runs DESC;`,
      htmlcss: htmlCardTemplate(
        "Group Anagrams",
        "Sorting + Map · O(n · k log k)",
        '["eat", "tea", "tan", "ate", "nat", "bat"]',
        '[["ate","eat","tea"],["bat"],["nat","tan"]]',
        "Sort each word into a canonical signature key so every anagram lands in the same bucket.",
      ),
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
    '    printf("Total: %d" "\\n", total);',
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
    '\tsteps := []string{"Plan", "Code", "Test", "Ship"}',
    "\tfor i, step := range steps {",
    '\t\tfmt.Println(i+1, step)',
    "\t}",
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

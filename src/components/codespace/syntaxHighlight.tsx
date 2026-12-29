import type { ReactNode } from "react";
import type { LanguageId } from "./languages";

const KEYWORDS_COMMON = new Set([
  "function", "const", "let", "var", "return", "if", "else", "for", "while", "of", "in", "new",
  "class", "public", "private", "protected", "static", "void", "import", "from", "export",
  "default", "true", "false", "null", "undefined", "def", "elif", "and", "or", "not", "None",
  "True", "False", "lambda", "enumerate", "len", "fn", "mut", "pub", "use", "match", "Some",
  "struct", "impl", "package", "func", "range", "make", "type", "interface", "async", "await",
  "try", "catch", "throw", "foreach", "using", "namespace", "val", "fun", "when", "guard",
  "local", "then", "end", "do", "ipairs", "pairs", "include", "auto", "typename", "template",
  "switch", "case", "break", "continue", "sizeof", "typedef", "this", "final", "as", "is",
  "SELECT", "FROM", "WHERE", "ORDER", "BY", "GROUP", "LIMIT", "DISTINCT", "ASC", "DESC", "AS",
  "AND", "OR", "LIKE", "COUNT", "SUM", "AVG", "MAX", "MIN", "select", "from", "where", "order",
  "by", "group", "limit", "distinct", "asc", "desc", "like", "count", "sum", "avg", "max", "min",
]);

const TYPES_COMMON = new Set([
  "Map", "Set", "Array", "String", "Number", "Boolean", "Object", "HashMap", "List", "ArrayList",
  "Deque", "ArrayDeque", "Dictionary", "Stack", "Vec", "Option", "Result", "Int", "IntArray",
  "Character", "Integer", "IList", "Console", "Arrays", "Math", "System", "vector",
  "unordered_map", "string", "stack", "std", "int", "bool", "char", "float", "double", "i32",
  "u8", "usize", "rune", "byte", "list", "dict", "str", "number", "boolean", "Lesson", "Solution",
  "fmt", "sort", "table", "main", "learners", "problems", "submissions",
]);

const isIdentStart = (ch: string) =>
  (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || ch === "_";

const isIdentPart = (ch: string) =>
  isIdentStart(ch) || (ch >= "0" && ch <= "9");

const isDigit = (ch: string) => ch >= "0" && ch <= "9";

export function highlightCode(code: string, language: LanguageId): ReactNode[] {
  const isHtml = language === "htmlcss";
  const isSql = language === "sql";
  const isHashComment = language === "python";
  const isDashComment = language === "sql" || language === "lua";
  const nodes: ReactNode[] = [];
  const len = code.length;
  let i = 0;
  let key = 0;
  let plain = "";

  const flushPlain = () => {
    if (plain) {
      nodes.push(plain);
      plain = "";
    }
  };

  const pushSpan = (text: string, className: string) => {
    flushPlain();
    nodes.push(
      <span key={key++} className={className}>
        {text}
      </span>,
    );
  };

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1] ?? "";

    // HTML comments
    if (isHtml && code.startsWith("<!--", i)) {
      const end = code.indexOf("-->", i + 4);
      const stop = end === -1 ? len : end + 3;
      pushSpan(code.slice(i, stop), "text-slate-500 italic");
      i = stop;
      continue;
    }

    // Block comments /* ... */
    if (!isHashComment && ch === "/" && next === "*") {
      const end = code.indexOf("*/", i + 2);
      const stop = end === -1 ? len : end + 2;
      pushSpan(code.slice(i, stop), "text-slate-500 italic");
      i = stop;
      continue;
    }

    // Line comments
    if (
      (isHashComment && ch === "#") ||
      (isDashComment && ch === "-" && next === "-") ||
      (!isHtml && !isHashComment && !isDashComment && ch === "/" && next === "/")
    ) {
      const nl = code.indexOf(String.fromCharCode(10), i);
      const stop = nl === -1 ? len : nl;
      pushSpan(code.slice(i, stop), "text-slate-500 italic");
      i = stop;
      continue;
    }

    // Strings
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i + 1;
      while (j < len) {
        if (code[j] === String.fromCharCode(92)) {
          j += 2;
          continue;
        }
        if (code[j] === ch) {
          j += 1;
          break;
        }
        j += 1;
      }
      pushSpan(code.slice(i, j), "text-emerald-300");
      i = j;
      continue;
    }

    // HTML tag names
    if (isHtml && ch === "<" && (isIdentStart(next) || next === "/" || next === "!")) {
      let j = i + 1;
      if (code[j] === "/" || code[j] === "!") j += 1;
      while (j < len && (isIdentPart(code[j]) || code[j] === "-")) j += 1;
      pushSpan(code.slice(i, j), "text-sky-300");
      i = j;
      continue;
    }

    // CSS hex colors
    if (isHtml && ch === "#" && /[0-9a-fA-F]/.test(next)) {
      let j = i + 1;
      while (j < len && /[0-9a-fA-F]/.test(code[j])) j += 1;
      pushSpan(code.slice(i, j), "text-amber-300");
      i = j;
      continue;
    }

    // Numbers
    if (isDigit(ch)) {
      let j = i + 1;
      while (j < len && (isDigit(code[j]) || code[j] === ".")) j += 1;
      pushSpan(code.slice(i, j), "text-amber-300");
      i = j;
      continue;
    }

    // Identifiers / keywords / types
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < len && isIdentPart(code[j])) j += 1;
      const word = code.slice(i, j);
      if (isHtml && code[j] === ":") {
        pushSpan(word, "text-violet-300");
      } else if (
        KEYWORDS_COMMON.has(word) &&
        (!isSql || word === word.toUpperCase() || word === word.toLowerCase())
      ) {
        pushSpan(word, "text-sky-300");
      } else if (TYPES_COMMON.has(word)) {
        pushSpan(word, "text-violet-300");
      } else {
        plain += word;
      }
      i = j;
      continue;
    }

    plain += ch;
    i += 1;
  }

  flushPlain();
  return nodes;
}

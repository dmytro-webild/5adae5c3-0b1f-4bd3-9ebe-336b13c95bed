export type SqlValue = string | number;
export type SqlRow = Record<string, SqlValue>;

export type SqlTableSchema = {
  name: string;
  columns: string[];
  rows: SqlRow[];
};

export const SAMPLE_SQL_TABLES: SqlTableSchema[] = [
  {
    name: "learners",
    columns: ["id", "name", "track", "solved", "score"],
    rows: [
      { id: 1, name: "Aarav", track: "DSA", solved: 42, score: 94 },
      { id: 2, name: "Meera", track: "Backend", solved: 31, score: 88 },
      { id: 3, name: "Karthik", track: "DSA", solved: 58, score: 97 },
      { id: 4, name: "Diya", track: "Frontend", solved: 27, score: 84 },
      { id: 5, name: "Vikram", track: "Data", solved: 35, score: 91 },
      { id: 6, name: "Nisha", track: "DSA", solved: 19, score: 79 },
    ],
  },
  {
    name: "problems",
    columns: ["id", "title", "difficulty", "category", "acceptance"],
    rows: [
      { id: 1, title: "Two Sum", difficulty: "Easy", category: "Hash Maps", acceptance: 54 },
      { id: 2, title: "Valid Parentheses", difficulty: "Easy", category: "Stacks", acceptance: 42 },
      { id: 3, title: "Binary Search", difficulty: "Easy", category: "Search", acceptance: 58 },
      { id: 4, title: "Group Anagrams", difficulty: "Medium", category: "Strings", acceptance: 69 },
      { id: 5, title: "LRU Cache", difficulty: "Medium", category: "Design", acceptance: 44 },
    ],
  },
  {
    name: "submissions",
    columns: ["id", "learner", "problem", "language", "status", "runtime_ms"],
    rows: [
      { id: 101, learner: "Aarav", problem: "Two Sum", language: "JavaScript", status: "Accepted", runtime_ms: 18 },
      { id: 102, learner: "Karthik", problem: "Binary Search", language: "C++", status: "Accepted", runtime_ms: 4 },
      { id: 103, learner: "Meera", problem: "Group Anagrams", language: "Java", status: "Accepted", runtime_ms: 29 },
      { id: 104, learner: "Diya", problem: "Valid Parentheses", language: "Python", status: "Wrong Answer", runtime_ms: 34 },
      { id: 105, learner: "Vikram", problem: "Two Sum", language: "Rust", status: "Accepted", runtime_ms: 2 },
      { id: 106, learner: "Nisha", problem: "Binary Search", language: "Go", status: "Accepted", runtime_ms: 9 },
      { id: 107, learner: "Aarav", problem: "Group Anagrams", language: "Python", status: "Accepted", runtime_ms: 26 },
    ],
  },
];

export type SqlResult = {
  columns: string[];
  rows: SqlRow[];
  durationMs: number;
  error?: string;
  note?: string;
};

const stripComments = (sql: string): string =>
  sql
    .replace(new RegExp("--[^" + String.fromCharCode(10) + "]*", "g"), " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .trim()
    .replace(/;+$/, "")
    .trim();

const parseLiteral = (raw: string): SqlValue => {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1);
  }
  const num = Number(trimmed);
  if (trimmed !== "" && !Number.isNaN(num)) return num;
  return trimmed;
};

const compareValues = (left: SqlValue, op: string, right: SqlValue): boolean => {
  if (op === "=") {
    return String(left).toLowerCase() === String(right).toLowerCase();
  }
  if (op === "!=" || op === "<>") {
    return String(left).toLowerCase() !== String(right).toLowerCase();
  }
  const lNum = Number(left);
  const rNum = Number(right);
  if (!Number.isNaN(lNum) && !Number.isNaN(rNum)) {
    if (op === ">") return lNum > rNum;
    if (op === ">=") return lNum >= rNum;
    if (op === "<") return lNum < rNum;
    if (op === "<=") return lNum <= rNum;
  }
  const lStr = String(left).toLowerCase();
  const rStr = String(right).toLowerCase();
  if (op === ">") return lStr > rStr;
  if (op === ">=") return lStr >= rStr;
  if (op === "<") return lStr < rStr;
  if (op === "<=") return lStr <= rStr;
  return false;
};

const matchesCondition = (row: SqlRow, expr: string): boolean => {
  const trimmed = expr.trim();
  const likeMatch = trimmed.match(/^([a-zA-Z_]\w*)\s+LIKE\s+(['"])(.*?)\2$/i);
  if (likeMatch) {
    const col = likeMatch[1];
    const escaped = likeMatch[3]
      .split("")
      .map((ch) => (".*+?^${}()|[]\\".includes(ch) ? "\\" + ch : ch))
      .join("");
    const pattern = escaped.replace(/%/g, ".*").replace(/_/g, ".");
    const val = String(row[col] ?? "");
    return new RegExp("^" + pattern + "$", "i").test(val);
  }

  const cmpMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!cmpMatch) {
    throw new Error(`Unsupported WHERE condition: "${trimmed}"`);
  }
  const col = cmpMatch[1];
  const op = cmpMatch[2];
  const rightVal = parseLiteral(cmpMatch[3]);
  const actualKey = Object.keys(row).find((k) => k.toLowerCase() === col.toLowerCase());
  if (!actualKey) {
    throw new Error(`Unknown column "${col}" in WHERE clause.`);
  }
  return compareValues(row[actualKey], op, rightVal);
};

const evaluateWhere = (rows: SqlRow[], whereClause: string): SqlRow[] => {
  const orParts = whereClause.split(/\s+OR\s+/i);
  return rows.filter((row) =>
    orParts.some((orPart) =>
      orPart
        .split(/\s+AND\s+/i)
        .every((andCond) => matchesCondition(row, andCond)),
    ),
  );
};

const resolveColumnKey = (columns: string[], name: string): string | undefined =>
  columns.find((col) => col.toLowerCase() === name.toLowerCase());

export const runSampleSql = (rawSql: string): SqlResult => {
  const start = performance.now();
  const cleaned = stripComments(rawSql);

  if (!cleaned) {
    return {
      columns: [],
      rows: [],
      durationMs: 0,
      error: "Write a SELECT query to run against the sample tables.",
    };
  }

  const match = cleaned.match(
    /^SELECT\s+(DISTINCT\s+)?([\s\S]+?)\s+FROM\s+([a-zA-Z_]\w*)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+GROUP\s+BY\s+([a-zA-Z_]\w*))?(?:\s+ORDER\s+BY\s+([a-zA-Z_]\w*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i,
  );

  if (!match) {
    return {
      columns: [],
      rows: [],
      durationMs: Math.round((performance.now() - start) * 10) / 10,
      error:
        "This browser SQL runner supports SELECT [DISTINCT] cols FROM table [WHERE ...] [GROUP BY col] [ORDER BY col ASC|DESC] [LIMIT n].",
    };
  }

  const [, distinctKw, selectListRaw, tableNameRaw, whereRaw, groupByRaw, orderColRaw, orderDirRaw, limitRaw] = match;
  const table = SAMPLE_SQL_TABLES.find(
    (item) => item.name.toLowerCase() === tableNameRaw.toLowerCase(),
  );

  if (!table) {
    const names = SAMPLE_SQL_TABLES.map((t) => t.name).join(", ");
    return {
      columns: [],
      rows: [],
      durationMs: Math.round((performance.now() - start) * 10) / 10,
      error: `Table "${tableNameRaw}" not found. Available sample tables: ${names}.`,
    };
  }

  try {
    let working = table.rows.map((r) => ({ ...r }));
    if (whereRaw) {
      working = evaluateWhere(working, whereRaw);
    }

    const selectParts = selectListRaw.split(",").map((s) => s.trim()).filter(Boolean);
    const hasAggregate = selectParts.some((p) => /^(COUNT|SUM|AVG|MAX|MIN)\s*\(/i.test(p));

    let outCols: string[] = [];
    let outRows: SqlRow[] = [];

    if (groupByRaw || hasAggregate) {
      const groupKey = groupByRaw ? resolveColumnKey(table.columns, groupByRaw) : undefined;
      if (groupByRaw && !groupKey) {
        throw new Error(`Unknown column "${groupByRaw}" in GROUP BY clause.`);
      }

      const buckets = new Map<string, SqlRow[]>();
      if (groupKey) {
        for (const row of working) {
          const k = String(row[groupKey]);
          const list = buckets.get(k) ?? [];
          list.push(row);
          buckets.set(k, list);
        }
      } else {
        buckets.set("__all__", working);
      }

      for (const part of selectParts) {
        const aliasMatch = part.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
        const expr = aliasMatch ? aliasMatch[1].trim() : part;
        const label = aliasMatch ? aliasMatch[2].trim() : expr;
        outCols.push(label);

        void expr;
      }

      for (const bucketRows of buckets.values()) {
        const rowObj: SqlRow = {};
        for (const part of selectParts) {
          const aliasMatch = part.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
          const expr = aliasMatch ? aliasMatch[1].trim() : part;
          const label = aliasMatch ? aliasMatch[2].trim() : expr;
          const aggMatch = expr.match(/^(COUNT|SUM|AVG|MAX|MIN)\s*\(\s*(\*|[a-zA-Z_]\w*)\s*\)$/i);

          if (aggMatch) {
            const fn = aggMatch[1].toUpperCase();
            const arg = aggMatch[2];
            if (fn === "COUNT") {
              rowObj[label] = bucketRows.length;
            } else {
              const colKey = resolveColumnKey(table.columns, arg);
              if (!colKey) throw new Error(`Unknown column "${arg}" in ${fn}().`);
              const nums = bucketRows.map((r) => Number(r[colKey])).filter((n) => !Number.isNaN(n));
              if (nums.length === 0) {
                rowObj[label] = 0;
              } else if (fn === "SUM") {
                rowObj[label] = Math.round(nums.reduce((a, b) => a + b, 0) * 100) / 100;
              } else if (fn === "AVG") {
                rowObj[label] = Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
              } else if (fn === "MAX") {
                rowObj[label] = Math.max(...nums);
              } else {
                rowObj[label] = Math.min(...nums);
              }
            }
          } else {
            const colKey = resolveColumnKey(table.columns, expr);
            if (!colKey) throw new Error(`Unknown column "${expr}" in SELECT list.`);
            rowObj[label] = bucketRows[0]?.[colKey] ?? "";
          }
        }
        outRows.push(rowObj);
      }
    } else {
      const requestedCols =
        selectParts.length === 1 && selectParts[0] === "*"
          ? table.columns
          : selectParts.map((part) => {
              const aliasMatch = part.match(/^([a-zA-Z_]\w*)\s+AS\s+([a-zA-Z_]\w*)$/i);
              const colName = aliasMatch ? aliasMatch[1] : part;
              const colKey = resolveColumnKey(table.columns, colName);
              if (!colKey) throw new Error(`Unknown column "${colName}" in table "${table.name}".`);
              return { source: colKey, label: aliasMatch ? aliasMatch[2] : colKey };
            });

      outCols = requestedCols.map((c) => (typeof c === "string" ? c : c.label));
      outRows = working.map((row) => {
        const next: SqlRow = {};
        for (const c of requestedCols) {
          if (typeof c === "string") {
            next[c] = row[c];
          } else {
            next[c.label] = row[c.source];
          }
        }
        return next;
      });
    }

    if (distinctKw) {
      const seen = new Set<string>();
      outRows = outRows.filter((row) => {
        const key = JSON.stringify(row);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    if (orderColRaw) {
      const sortKey = outCols.find((c) => c.toLowerCase() === orderColRaw.toLowerCase());
      if (sortKey) {
        const dir = orderDirRaw?.toUpperCase() === "DESC" ? -1 : 1;
        outRows.sort((a, b) => {
          const av = a[sortKey];
          const bv = b[sortKey];
          if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
          return String(av).localeCompare(String(bv)) * dir;
        });
      }
    }

    if (limitRaw) {
      outRows = outRows.slice(0, Number(limitRaw));
    }

    return {
      columns: outCols,
      rows: outRows,
      durationMs: Math.max(0.1, Math.round((performance.now() - start) * 10) / 10),
      note: "Executed live against GrowthMind sample in-browser tables.",
    };
  } catch (err) {
    return {
      columns: [],
      rows: [],
      durationMs: Math.round((performance.now() - start) * 10) / 10,
      error: err instanceof Error ? err.message : String(err),
    };
  }
};

/* ==========================================================================
   IT205 Unified T-SQL Parser, Sandbox Executor & Concept-Driven Grader
   Strictly scoped to IT205 curriculum (NO JOIN).
   Works in both browser (window.DBSqlEngine) and Node.js (module.exports).
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DBSqlEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- 1. STRING-SAFE PREPROCESSING & TOKEN UTILITIES ---------- */

  /**
   * Strips SQL comments (-- and /* *\/) outside string literals,
   * splits multi-statement input on semicolons outside quotes,
   * and normalizes whitespace outside string literals.
   */
  function splitSqlStatements(rawSql) {
    if (typeof rawSql !== 'string') return [];
    let out = '';
    let i = 0;
    const n = rawSql.length;
    let inSingle = false;
    let inDouble = false;

    while (i < n) {
      const ch = rawSql[i];
      const next = i + 1 < n ? rawSql[i + 1] : '';

      if (inSingle) {
        out += ch;
        if (ch === "'" && next === "'") {
          out += next;
          i += 2;
          continue;
        }
        if (ch === "'") inSingle = false;
        i++;
        continue;
      }

      if (inDouble) {
        out += ch;
        if (ch === '"') inDouble = false;
        i++;
        continue;
      }

      if (ch === "'") {
        inSingle = true;
        out += ch;
        i++;
        continue;
      }
      if (ch === '"') {
        inDouble = true;
        out += ch;
        i++;
        continue;
      }

      // Line comment: -- ...
      if (ch === '-' && next === '-') {
        i += 2;
        while (i < n && rawSql[i] !== '\n') i++;
        out += ' ';
        continue;
      }

      // Block comment: /* ... */
      if (ch === '/' && next === '*') {
        i += 2;
        while (i < n - 1 && !(rawSql[i] === '*' && rawSql[i + 1] === '/')) i++;
        i += 2;
        out += ' ';
        continue;
      }

      out += ch;
      i++;
    }

    // Split on ';' outside quotes
    const stmts = [];
    let cur = '';
    inSingle = false;
    inDouble = false;
    for (let j = 0; j < out.length; j++) {
      const ch = out[j];
      if (ch === "'" && !inDouble) {
        inSingle = !inSingle;
        cur += ch;
      } else if (ch === '"' && !inSingle) {
        inDouble = !inDouble;
        cur += ch;
      } else if (ch === ';' && !inSingle && !inDouble) {
        const trimmed = collapseSpacesOutsideQuotes(cur);
        if (trimmed) stmts.push(trimmed);
        cur = '';
      } else {
        cur += ch;
      }
    }
    const tail = collapseSpacesOutsideQuotes(cur);
    if (tail) stmts.push(tail);
    return stmts;
  }

  /**
   * Collapses whitespace runs to single spaces outside string literals,
   * while preserving exact string literal contents.
   */
  function collapseSpacesOutsideQuotes(str) {
    let res = '';
    let inSingle = false;
    let inDouble = false;
    let lastWasSpace = false;

    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (inSingle) {
        res += ch;
        if (ch === "'" && str[i + 1] === "'") {
          res += "'";
          i++;
        } else if (ch === "'") {
          inSingle = false;
        }
        lastWasSpace = false;
        continue;
      }
      if (inDouble) {
        res += ch;
        if (ch === '"') inDouble = false;
        lastWasSpace = false;
        continue;
      }
      if (ch === "'") {
        inSingle = true;
        res += ch;
        lastWasSpace = false;
        continue;
      }
      if (ch === '"') {
        inDouble = true;
        res += ch;
        lastWasSpace = false;
        continue;
      }
      if (/\s/.test(ch)) {
        if (!lastWasSpace) {
          res += ' ';
          lastWasSpace = true;
        }
      } else {
        res += ch;
        lastWasSpace = false;
      }
    }
    return res.trim();
  }

  /**
   * Splits a string by a delimiter character (e.g. ',') at paren depth 0 and outside quotes.
   */
  function splitTopLevel(str, delim) {
    const parts = [];
    let cur = '';
    let depth = 0;
    let inSingle = false;
    let inDouble = false;

    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && !inDouble) {
        inSingle = !inSingle;
        cur += ch;
      } else if (ch === '"' && !inSingle) {
        inDouble = !inDouble;
        cur += ch;
      } else if (!inSingle && !inDouble) {
        if (ch === '(') { depth++; cur += ch; }
        else if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; }
        else if (ch === delim && depth === 0) {
          parts.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      } else {
        cur += ch;
      }
    }
    if (cur.trim() || parts.length) parts.push(cur.trim());
    return parts.filter(p => p.length > 0);
  }

  /**
   * Splits a condition string by a keyword ('AND' or 'OR') at paren depth 0 and outside quotes.
   * Respects BETWEEN ... AND ... so the AND inside BETWEEN is not treated as a boolean split.
   */
  function splitByLogicalOp(expr, opWord) {
    const parts = [];
    let cur = '';
    let depth = 0;
    let inSingle = false;
    let inDouble = false;
    let pendingBetweenAnd = false;
    const upperOp = opWord.toUpperCase();

    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (ch === "'" && !inDouble) {
        inSingle = !inSingle;
        cur += ch;
        i++;
        continue;
      }
      if (ch === '"' && !inSingle) {
        inDouble = !inDouble;
        cur += ch;
        i++;
        continue;
      }
      if (!inSingle && !inDouble) {
        if (ch === '(') { depth++; cur += ch; i++; continue; }
        if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; i++; continue; }

        if (depth === 0 && /[A-Za-z]/.test(ch)) {
          const prevChar = i > 0 ? expr[i - 1] : ' ';
          if (!/[A-Za-z0-9_]/.test(prevChar)) {
            let j = i;
            while (j < expr.length && /[A-Za-z0-9_]/.test(expr[j])) j++;
            const word = expr.slice(i, j).toUpperCase();
            if (word === 'BETWEEN') {
              pendingBetweenAnd = true;
              cur += expr.slice(i, j);
              i = j;
              continue;
            }
            if (word === 'AND' && pendingBetweenAnd) {
              pendingBetweenAnd = false;
              cur += expr.slice(i, j);
              i = j;
              continue;
            }
            if (word === upperOp) {
              parts.push(cur.trim());
              cur = '';
              i = j;
              continue;
            }
            cur += expr.slice(i, j);
            i = j;
            continue;
          }
        }
      }
      cur += ch;
      i++;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function stripOuterParens(expr) {
    let s = expr.trim();
    while (s.startsWith('(') && s.endsWith(')')) {
      let depth = 0;
      let inSingle = false;
      let wrapsAll = true;
      for (let i = 0; i < s.length - 1; i++) {
        const ch = s[i];
        if (ch === "'") inSingle = !inSingle;
        else if (!inSingle) {
          if (ch === '(') depth++;
          else if (ch === ')') depth--;
          if (depth === 0) { wrapsAll = false; break; }
        }
      }
      if (!wrapsAll) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  }

  function cleanIdent(raw) {
    return raw.trim().replace(/^\[|\]$/g, '').replace(/^"|"$/g, '');
  }

  function resolveCol(cols, rawName) {
    const clean = cleanIdent(rawName).toLowerCase();
    return cols.find(c => c.toLowerCase() === clean) || null;
  }

  function parseLiteral(tok) {
    const t = tok.trim();
    if (/^NULL$/i.test(t)) return null;
    if (/^'(.*)'$/.test(t)) return t.slice(1, -1).replace(/''/g, "'");
    if (/^"(.*)"$/.test(t)) return t.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
    return t;
  }

  /**
   * Evaluates a scalar expression against a row (column, literal, or simple arithmetic like Salary + 500).
   */
  function evalScalarExpr(expr, row, cols) {
    const s = stripOuterParens(expr);
    if (/^NULL$/i.test(s)) return null;
    if (/^'(.*)'$/.test(s)) return s.slice(1, -1).replace(/''/g, "'");
    if (/^"(.*)"$/.test(s)) return s.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);

    // Check binary arithmetic outside quotes: + - * /
    const arithM = s.match(/^(\[?[A-Za-z_]\w*\]?|-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(\[?[A-Za-z_]\w*\]?|-?\d+(?:\.\d+)?)$/);
    if (arithM) {
      const lhs = evalScalarExpr(arithM[1], row, cols);
      const rhs = evalScalarExpr(arithM[3], row, cols);
      if (typeof lhs !== 'number' || typeof rhs !== 'number') {
        throw new Error(`لا يمكن تنفيذ العملية الحسابية في: ${s}`);
      }
      if (arithM[2] === '+') return lhs + rhs;
      if (arithM[2] === '-') return lhs - rhs;
      if (arithM[2] === '*') return lhs * rhs;
      if (arithM[2] === '/') return rhs === 0 ? null : lhs / rhs;
    }

    const col = resolveCol(cols, s);
    if (col) return row[col];

    throw new Error(`القيمة أو العمود "${s}" غير معروف.`);
  }

  function compareValues(a, b, op) {
    if (a === null || b === null) return false;
    const isNum = typeof a === 'number' && typeof b === 'number';
    const ca = isNum ? a : String(a).toLowerCase();
    const cb = isNum ? b : String(b).toLowerCase();
    if (op === '=') return ca === cb;
    if (op === '<>' || op === '!=') return ca !== cb;
    if (op === '>') return ca > cb;
    if (op === '<') return ca < cb;
    if (op === '>=') return ca >= cb;
    if (op === '<=') return ca <= cb;
    return false;
  }

  /* ---------- 2. WHERE / HAVING CONDITION EVALUATOR ---------- */

  function evalWhere(row, cols, whereStr) {
    if (!whereStr) return true;
    const s = stripOuterParens(whereStr);

    const orParts = splitByLogicalOp(s, 'OR');
    if (orParts.length > 1) {
      return orParts.some(p => evalWhere(row, cols, p));
    }

    const andParts = splitByLogicalOp(s, 'AND');
    if (andParts.length > 1) {
      return andParts.every(p => evalWhere(row, cols, p));
    }

    if (/^NOT\s+/i.test(s)) {
      return !evalWhere(row, cols, s.replace(/^NOT\s+/i, ''));
    }

    let m;

    // IS [NOT] NULL
    m = s.match(/^(\[?[A-Za-z_]\w*\]?)\s+IS\s+(NOT\s+)?NULL$/i);
    if (m) {
      const col = resolveCol(cols, m[1]);
      if (!col) throw new Error(`العمود "${m[1]}" غير موجود.`);
      const isNull = row[col] === null || row[col] === undefined;
      return m[2] ? !isNull : isNull;
    }

    // [NOT] BETWEEN a AND b
    m = s.match(/^(\[?[A-Za-z_]\w*\]?)\s+(NOT\s+)?BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
    if (m) {
      const col = resolveCol(cols, m[1]);
      if (!col) throw new Error(`العمود "${m[1]}" غير موجود.`);
      const v = row[col];
      if (v === null || v === undefined) return false;
      const lo = parseLiteral(m[3]);
      const hi = parseLiteral(m[4]);
      const ok = compareValues(v, lo, '>=') && compareValues(v, hi, '<=');
      return m[2] ? !ok : ok;
    }

    // [NOT] IN (...)
    m = s.match(/^(\[?[A-Za-z_]\w*\]?)\s+(NOT\s+)?IN\s*\((.+)\)$/i);
    if (m) {
      const col = resolveCol(cols, m[1]);
      if (!col) throw new Error(`العمود "${m[1]}" غير موجود.`);
      const vals = splitTopLevel(m[3], ',').map(parseLiteral);
      const v = row[col];
      if (v === null || v === undefined) return false;
      const ok = vals.some(x => compareValues(v, x, '='));
      return m[2] ? !ok : ok;
    }

    // [NOT] LIKE 'pattern'
    m = s.match(/^(\[?[A-Za-z_]\w*\]?)\s+(NOT\s+)?LIKE\s+('(?:''|[^'])*'|"[^"]*")$/i);
    if (m) {
      const col = resolveCol(cols, m[1]);
      if (!col) throw new Error(`العمود "${m[1]}" غير موجود.`);
      const v = row[col];
      if (v === null || v === undefined) return false;
      const pat = parseLiteral(m[3]);
      const regexStr = '^' + pat
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/%/g, '.*')
        .replace(/_/g, '.') + '$';
      const ok = new RegExp(regexStr, 'i').test(String(v));
      return m[2] ? !ok : ok;
    }

    // Standard comparison: col op val (also supports val op col)
    m = s.match(/^(.+?)\s*(>=|<=|<>|!=|=|>|<)\s*(.+)$/);
    if (m) {
      const lhsCol = resolveCol(cols, m[1]);
      const rhsCol = resolveCol(cols, m[3]);
      if (lhsCol) {
        const a = row[lhsCol];
        const b = rhsCol ? row[rhsCol] : parseLiteral(m[3]);
        return compareValues(a, b, m[2]);
      }
      if (rhsCol) {
        const a = parseLiteral(m[1]);
        const b = row[rhsCol];
        return compareValues(a, b, m[2]);
      }
      throw new Error(`العمود "${m[1].trim()}" غير موجود في الجدول.`);
    }

    throw new Error(`صيغة شرط WHERE غير مفهومة: ${s}`);
  }

  function computeAggregate(fnName, arg, groupRows, cols) {
    const fn = fnName.toUpperCase();
    const cleanArg = arg.trim();
    if (fn === 'COUNT') {
      if (cleanArg === '*') return groupRows.length;
      const col = resolveCol(cols, cleanArg);
      if (!col) throw new Error(`العمود "${cleanArg}" غير موجود.`);
      return groupRows.filter(r => r[col] !== null && r[col] !== undefined).length;
    }
    const col = resolveCol(cols, cleanArg);
    if (!col) throw new Error(`العمود "${cleanArg}" غير موجود.`);
    const nums = groupRows.map(r => r[col]).filter(v => typeof v === 'number');
    if (!nums.length) return null;
    if (fn === 'MAX') return Math.max(...nums);
    if (fn === 'MIN') return Math.min(...nums);
    if (fn === 'SUM') return nums.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') return +(nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2);
    throw new Error(`دالة تجميع غير مدعومة: ${fnName}`);
  }

  function evalHaving(groupRows, cols, havingStr) {
    if (!havingStr) return true;
    const s = stripOuterParens(havingStr);

    const orParts = splitByLogicalOp(s, 'OR');
    if (orParts.length > 1) return orParts.some(p => evalHaving(groupRows, cols, p));

    const andParts = splitByLogicalOp(s, 'AND');
    if (andParts.length > 1) return andParts.every(p => evalHaving(groupRows, cols, p));

    const m = s.match(/^(MAX|MIN|AVG|SUM|COUNT)\s*\(\s*([^)]+)\s*\)\s*(>=|<=|<>|!=|=|>|<)\s*(.+)$/i);
    if (!m) throw new Error(`صيغة شرط HAVING غير صحيحة (مثال: HAVING COUNT(*) > 1): ${s}`);
    const lhs = computeAggregate(m[1], m[2], groupRows, cols);
    const rhs = parseLiteral(m[4]);
    return compareValues(lhs, rhs, m[3]);
  }

  /* ---------- 3. SANDBOX DATABASE CLONING & TABLE HELPERS ---------- */

  function cloneTablesMap(tablesMap) {
    const copy = {};
    for (const key of Object.keys(tablesMap)) {
      const t = tablesMap[key];
      copy[key] = {
        name: t.name,
        cols: t.cols.slice(),
        colTypes: t.colTypes ? Object.assign({}, t.colTypes) : {},
        rows: t.rows.map(r => Object.assign({}, r))
      };
    }
    return copy;
  }

  function buildTablesMapFromLab(lab) {
    const map = {};
    (lab.tables || []).forEach(t => {
      const rawName = (t.title || '').replace(/^Table\s*\d+\s*:\s*/i, '').trim();
      const cols = (t.headers || []).map(h => h.replace(/\s*\([^)]*\)/g, '').trim());
      const rows = (t.rows || []).map(r => {
        const obj = {};
        cols.forEach((c, idx) => {
          const raw = r[idx];
          if (raw === 'NULL' || raw === null || raw === undefined) obj[c] = null;
          else if (/^-?\d+(\.\d+)?$/.test(String(raw).trim())) obj[c] = Number(raw);
          else obj[c] = String(raw);
        });
        return obj;
      });
      map[rawName.toLowerCase()] = { name: rawName, cols, colTypes: {}, rows };
    });
    return map;
  }

  /* ---------- 4. STATEMENT EXECUTORS (SELECT, INSERT, UPDATE, DELETE, ALTER) ---------- */

  function findTopLevelKeyword(str, pattern) {
    let depth = 0;
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && !inDouble) { inSingle = !inSingle; continue; }
      if (ch === '"' && !inSingle) { inDouble = !inDouble; continue; }
      if (inSingle || inDouble) continue;
      if (ch === '(') { depth++; continue; }
      if (ch === ')') { depth = Math.max(0, depth - 1); continue; }
      if (depth === 0) {
        const prev = i > 0 ? str[i - 1] : ' ';
        if (/[A-Za-z0-9_]/.test(prev)) continue;
        const sub = str.slice(i);
        const m = sub.match(pattern);
        if (m && m.index === 0) {
          return { idx: i, len: m[0].length, match: m };
        }
      }
    }
    return null;
  }

  function executeSelectStmt(stmt, db) {
    if (/\bJOIN\b/i.test(stmt)) {
      throw new Error('تنبيه: JOIN خارج نطاق منهج IT205 — اكتب استعلام SELECT على جدول واحد.');
    }

    const fromTok = findTopLevelKeyword(stmt, /^FROM\s+(\[?[A-Za-z_]\w*\]?)/i);
    if (!fromTok) {
      throw new Error('تأكد من كتابة FROM متبوعة باسم الجدول.');
    }

    const tblNameRaw = cleanIdent(fromTok.match[1]);
    const tbl = db[tblNameRaw.toLowerCase()];
    if (!tbl) {
      const avail = Object.values(db).map(t => t.name).join(', ');
      throw new Error(`الجدول "${tblNameRaw}" غير موجود. الجداول المتاحة: ${avail}`);
    }

    let selectPart = stmt.slice(6, fromTok.idx).trim(); // after 'SELECT'
    const rest = stmt.slice(fromTok.idx + fromTok.len).trim();

    let distinct = false;
    let topN = null;

    // Support DISTINCT and TOP N / TOP (N) in either order
    let changed = true;
    while (changed) {
      changed = false;
      if (!distinct && /^DISTINCT\b/i.test(selectPart)) {
        distinct = true;
        selectPart = selectPart.replace(/^DISTINCT\b/i, '').trim();
        changed = true;
      }
      const topM = selectPart.match(/^TOP\s*(?:\(\s*(\d+)\s*\)|(\d+)\b)/i);
      if (topN === null && topM) {
        topN = Number(topM[1] || topM[2]);
        selectPart = selectPart.slice(topM[0].length).trim();
        changed = true;
      }
    }

    if (!selectPart) {
      throw new Error('تأكد من تحديد الأعمدة بعد SELECT (مثل * أو أسماء الأعمدة).');
    }

    const cWhere = findTopLevelKeyword(rest, /^WHERE\b/i);
    const cGroup = findTopLevelKeyword(rest, /^GROUP\s+BY\b/i);
    const cHaving = findTopLevelKeyword(rest, /^HAVING\b/i);
    const cOrder = findTopLevelKeyword(rest, /^ORDER\s+BY\b/i);

    // Check for unexpected trailing tokens before first clause
    const firstClauseIdx = [cWhere, cGroup, cHaving, cOrder].filter(Boolean).reduce((min, c) => Math.min(min, c.idx), rest.length);
    const strayAfterFrom = rest.slice(0, firstClauseIdx).trim();
    if (strayAfterFrom) {
      throw new Error(`صيغة غير متوقعة بعد اسم الجدول: "${strayAfterFrom}"`);
    }

    const sliceBetween = (startObj, nextObjs) => {
      if (!startObj) return null;
      const after = startObj.idx + startObj.len;
      const ends = nextObjs.filter(Boolean).map(x => x.idx).filter(i => i > startObj.idx);
      const end = ends.length ? Math.min(...ends) : rest.length;
      return rest.slice(after, end).trim();
    };

    const whereStr = sliceBetween(cWhere, [cGroup, cHaving, cOrder]);
    const groupStr = sliceBetween(cGroup, [cHaving, cOrder]);
    const havingStr = sliceBetween(cHaving, [cOrder]);
    const orderStr = sliceBetween(cOrder, []);

    let rows = tbl.rows.slice();
    if (whereStr) {
      rows = rows.filter(r => evalWhere(r, tbl.cols, whereStr));
    }

    const rawItems = splitTopLevel(selectPart, ',');
    if (!rawItems.length) {
      throw new Error('تأكد من كتابة الأعمدة المطلوبة بعد SELECT.');
    }

    const parseSelectItem = (it) => {
      // Pure '*'
      if (it === '*') return { kind: 'star' };

      // Check for aggregate function with optional alias: FUNC(arg) [AS] Alias
      const aggFull = it.match(/^(MAX|MIN|AVG|SUM|COUNT)\s*\(\s*([^)]+)\s*\)(?:\s+(?:AS\s+)?(\[?[A-Za-z_]\w*\]?))?$/i);
      if (aggFull) {
        const fn = aggFull[1].toUpperCase();
        const arg = aggFull[2].trim();
        const alias = aggFull[3] ? cleanIdent(aggFull[3]) : `${fn}(${arg})`;
        return { kind: 'agg', fn, arg, label: alias, rawExpr: `${fn}(${arg})`.toLowerCase() };
      }

      // Check for column with optional alias: col [AS] Alias
      const colAlias = it.match(/^(\[?[A-Za-z_]\w*\]?)(?:\s+(?:AS\s+)?(\[?[A-Za-z_]\w*\]?))?$/i);
      if (colAlias) {
        const col = resolveCol(tbl.cols, colAlias[1]);
        if (!col) throw new Error(`العمود "${colAlias[1]}" غير موجود في جدول ${tbl.name}.`);
        const label = colAlias[2] ? cleanIdent(colAlias[2]) : col;
        return { kind: 'col', col, label };
      }

      throw new Error(`تعذّر فهم التعبير في SELECT: "${it}"`);
    };

    const parsedItems = [];
    for (const it of rawItems) {
      const p = parseSelectItem(it);
      if (p.kind === 'star') {
        tbl.cols.forEach(c => parsedItems.push({ kind: 'col', col: c, label: c }));
      } else {
        parsedItems.push(p);
      }
    }

    const hasAgg = parsedItems.some(p => p.kind === 'agg');
    const headers = parsedItems.map(p => p.label);
    let outRows = [];

    if (groupStr || hasAgg) {
      let groupCols = [];
      if (groupStr) {
        groupCols = splitTopLevel(groupStr, ',').map(g => {
          const gc = resolveCol(tbl.cols, g);
          if (!gc) throw new Error(`عمود GROUP BY "${g}" غير موجود في جدول ${tbl.name}.`);
          return gc;
        });
      }

      const groups = new Map();
      if (groupCols.length) {
        rows.forEach(r => {
          const k = JSON.stringify(groupCols.map(c => r[c]));
          if (!groups.has(k)) groups.set(k, []);
          groups.get(k).push(r);
        });
      } else {
        groups.set('__ALL__', rows);
      }

      for (const [, gRows] of groups.entries()) {
        if (havingStr && !evalHaving(gRows, tbl.cols, havingStr)) continue;
        const lookup = {};
        const arr = parsedItems.map(pi => {
          const v = pi.kind === 'agg'
            ? computeAggregate(pi.fn, pi.arg, gRows, tbl.cols)
            : (gRows[0] ? gRows[0][pi.col] : null);
          lookup[pi.label.toLowerCase()] = v;
          if (pi.kind === 'col') lookup[pi.col.toLowerCase()] = v;
          if (pi.kind === 'agg') lookup[pi.rawExpr] = v;
          return v;
        });
        outRows.push({ arr, lookup, gRows });
      }
    } else {
      outRows = rows.map(r => {
        const lookup = {};
        tbl.cols.forEach(c => { lookup[c.toLowerCase()] = r[c]; });
        const arr = parsedItems.map(pi => {
          const v = r[pi.col];
          lookup[pi.label.toLowerCase()] = v;
          return v;
        });
        return { arr, lookup };
      });
    }

    if (orderStr) {
      const orderSpecs = splitTopLevel(orderStr, ',').map(spec => {
        const om = spec.match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
        if (!om) throw new Error(`صيغة ORDER BY غير صحيحة: ${spec}`);
        const target = om[1].trim();
        const desc = Boolean(om[2] && om[2].toUpperCase() === 'DESC');
        const aggM = target.match(/^(MAX|MIN|AVG|SUM|COUNT)\s*\(\s*([^)]+)\s*\)$/i);
        if (aggM) {
          return { kind: 'agg', fn: aggM[1].toUpperCase(), arg: aggM[2].trim(), desc };
        }
        const key = cleanIdent(target).toLowerCase();
        // Verify column or alias exists
        const known = resolveCol(tbl.cols, target) || parsedItems.some(p => p.label.toLowerCase() === key);
        if (!known) throw new Error(`عمود الترتيب "${target}" غير موجود في ORDER BY.`);
        return { kind: 'key', key, desc };
      });

      outRows.sort((a, b) => {
        for (const sp of orderSpecs) {
          let va, vb;
          if (sp.kind === 'agg') {
            va = a.gRows ? computeAggregate(sp.fn, sp.arg, a.gRows, tbl.cols) : a.lookup[`${sp.fn}(${sp.arg})`.toLowerCase()];
            vb = b.gRows ? computeAggregate(sp.fn, sp.arg, b.gRows, tbl.cols) : b.lookup[`${sp.fn}(${sp.arg})`.toLowerCase()];
          } else {
            va = a.lookup[sp.key];
            vb = b.lookup[sp.key];
          }
          if (va === vb) continue;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          const cmp = (typeof va === 'number' && typeof vb === 'number')
            ? (va - vb)
            : String(va).localeCompare(String(vb));
          if (cmp !== 0) return sp.desc ? -cmp : cmp;
        }
        return 0;
      });
    }

    let finalRows = outRows.map(x => x.arr);
    if (distinct) {
      const seen = new Set();
      finalRows = finalRows.filter(r => {
        const k = JSON.stringify(r);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    if (topN !== null) {
      finalRows = finalRows.slice(0, topN);
    }

    return {
      kind: 'select',
      cmd: 'SELECT',
      headers,
      rows: finalRows,
      hasOrder: Boolean(orderStr),
      hasTop: topN !== null
    };
  }

  function executeInsertStmt(stmt, db) {
    const m = stmt.match(/^INSERT\s+(?:INTO\s+)?(\[?[A-Za-z_]\w*\]?)\s*(?:\(([^)]+)\))?\s*VALUES\s*(.+)$/i);
    if (!m) {
      throw new Error('صيغة INSERT غير صحيحة. مثال: INSERT INTO Table (Col1, Col2) VALUES (Val1, Val2);');
    }
    const tblName = cleanIdent(m[1]);
    const tbl = db[tblName.toLowerCase()];
    if (!tbl) {
      throw new Error(`الجدول "${tblName}" غير موجود.`);
    }

    let targetCols = tbl.cols.slice();
    if (m[2]) {
      targetCols = splitTopLevel(m[2], ',').map(c => {
        const resolved = resolveCol(tbl.cols, c);
        if (!resolved) throw new Error(`العمود "${c}" غير موجود في جدول ${tbl.name}.`);
        return resolved;
      });
    }

    // Parse one or more value tuples: (...), (...)
    const tupleParts = splitTopLevel(m[3], ',');
    let inserted = 0;
    for (const tup of tupleParts) {
      if (!tup.startsWith('(') || !tup.endsWith(')')) {
        throw new Error(`تأكد من وضع القيم داخل أقواس بعد VALUES: ${tup}`);
      }
      const vals = splitTopLevel(tup.slice(1, -1), ',').map(parseLiteral);
      if (vals.length !== targetCols.length) {
        throw new Error(`عدد القيم (${vals.length}) لا يطابق عدد الأعمدة (${targetCols.length}).`);
      }
      const newRow = {};
      tbl.cols.forEach(c => { newRow[c] = null; });
      targetCols.forEach((c, idx) => { newRow[c] = vals[idx]; });
      tbl.rows.push(newRow);
      inserted++;
    }

    return {
      kind: 'dml',
      cmd: 'INSERT',
      table: tbl.name,
      affectedRows: inserted,
      headers: tbl.cols.slice(),
      rows: tbl.rows.map(r => tbl.cols.map(c => r[c]))
    };
  }

  function executeUpdateStmt(stmt, db) {
    const m = stmt.match(/^UPDATE\s+(\[?[A-Za-z_]\w*\]?)\s+SET\s+(.+)$/i);
    if (!m) {
      throw new Error('صيغة UPDATE غير صحيحة. مثال: UPDATE Table SET Col = Value WHERE Condition;');
    }
    const tblName = cleanIdent(m[1]);
    const tbl = db[tblName.toLowerCase()];
    if (!tbl) throw new Error(`الجدول "${tblName}" غير موجود.`);

    const rest = m[2].trim();
    const wTok = findTopLevelKeyword(rest, /^WHERE\b/i);
    const setStr = wTok ? rest.slice(0, wTok.idx).trim() : rest;
    const whereStr = wTok ? rest.slice(wTok.idx + wTok.len).trim() : null;

    const assignments = splitTopLevel(setStr, ',').map(a => {
      const am = a.match(/^(\[?[A-Za-z_]\w*\]?)\s*=\s*(.+)$/);
      if (!am) throw new Error(`صيغة التعيين في SET غير صحيحة: ${a}`);
      const col = resolveCol(tbl.cols, am[1]);
      if (!col) throw new Error(`العمود "${am[1]}" غير موجود في جدول ${tbl.name}.`);
      return { col, expr: am[2].trim() };
    });

    let affected = 0;
    tbl.rows.forEach(r => {
      if (!whereStr || evalWhere(r, tbl.cols, whereStr)) {
        assignments.forEach(asgn => {
          r[asgn.col] = evalScalarExpr(asgn.expr, r, tbl.cols);
        });
        affected++;
      }
    });

    return {
      kind: 'dml',
      cmd: 'UPDATE',
      table: tbl.name,
      affectedRows: affected,
      hadWhere: Boolean(whereStr),
      headers: tbl.cols.slice(),
      rows: tbl.rows.map(r => tbl.cols.map(c => r[c]))
    };
  }

  function executeDeleteStmt(stmt, db) {
    const m = stmt.match(/^DELETE\s+(?:FROM\s+)?(\[?[A-Za-z_]\w*\]?)(?:\s+(.*))?$/i);
    if (!m) {
      throw new Error('صيغة DELETE غير صحيحة. مثال: DELETE FROM Table WHERE Condition;');
    }
    const tblName = cleanIdent(m[1]);
    const tbl = db[tblName.toLowerCase()];
    if (!tbl) throw new Error(`الجدول "${tblName}" غير موجود.`);

    const rest = (m[2] || '').trim();
    let whereStr = null;
    if (rest) {
      const wm = rest.match(/^WHERE\s+(.+)$/i);
      if (!wm) throw new Error(`صيغة غير متوقعة في DELETE: "${rest}"`);
      whereStr = wm[1].trim();
    }

    const before = tbl.rows.length;
    if (whereStr) {
      tbl.rows = tbl.rows.filter(r => !evalWhere(r, tbl.cols, whereStr));
    } else {
      tbl.rows = [];
    }
    const affected = before - tbl.rows.length;

    return {
      kind: 'dml',
      cmd: 'DELETE',
      table: tbl.name,
      affectedRows: affected,
      hadWhere: Boolean(whereStr),
      headers: tbl.cols.slice(),
      rows: tbl.rows.map(r => tbl.cols.map(c => r[c]))
    };
  }

  function normalizeSqlType(rawType) {
    return rawType
      .replace(/\s+/g, ' ')
      .replace(/\s*\(\s*/g, '(')
      .replace(/\s*\)\s*/g, ')')
      .trim()
      .toUpperCase()
      .replace(/^NVARCHAR\b/, 'VARCHAR');
  }

  function executeAlterStmt(stmt, db) {
    const addM = stmt.match(/^ALTER\s+TABLE\s+(\[?[A-Za-z_]\w*\]?)\s+ADD\s+(?:COLUMN\s+)?(\[?[A-Za-z_]\w*\]?)\s+([A-Za-z]+(?:\s*\(\s*\d+(?:\s*,\s*\d+)?\s*\))?)(.*)$/i);
    if (addM) {
      const tblName = cleanIdent(addM[1]);
      const tbl = db[tblName.toLowerCase()];
      if (!tbl) throw new Error(`الجدول "${tblName}" غير موجود.`);
      const colName = cleanIdent(addM[2]);
      const dataType = normalizeSqlType(addM[3]);
      if (!resolveCol(tbl.cols, colName)) {
        tbl.cols.push(colName);
        tbl.rows.forEach(r => { r[colName] = null; });
      }
      tbl.colTypes[colName.toLowerCase()] = dataType;
      return {
        kind: 'ddl',
        cmd: 'ALTER',
        action: 'ADD',
        table: tbl.name,
        colName,
        dataType,
        headers: tbl.cols.slice(),
        rows: tbl.rows.map(r => tbl.cols.map(c => r[c]))
      };
    }

    const dropM = stmt.match(/^ALTER\s+TABLE\s+(\[?[A-Za-z_]\w*\]?)\s+DROP\s+COLUMN\s+(\[?[A-Za-z_]\w*\]?)$/i);
    if (dropM) {
      const tblName = cleanIdent(dropM[1]);
      const tbl = db[tblName.toLowerCase()];
      if (!tbl) throw new Error(`الجدول "${tblName}" غير موجود.`);
      const col = resolveCol(tbl.cols, dropM[2]);
      if (!col) throw new Error(`العمود "${dropM[2]}" غير موجود في جدول ${tbl.name}.`);
      tbl.cols = tbl.cols.filter(c => c !== col);
      tbl.rows.forEach(r => { delete r[col]; });
      return {
        kind: 'ddl',
        cmd: 'ALTER',
        action: 'DROP',
        table: tbl.name,
        colName: col,
        headers: tbl.cols.slice(),
        rows: tbl.rows.map(r => tbl.cols.map(c => r[c]))
      };
    }

    throw new Error('صيغة ALTER TABLE غير صحيحة. مثال: ALTER TABLE Students ADD Email VARCHAR(100);');
  }

  function executeScript(rawSql, baseTablesMap) {
    const stmts = splitSqlStatements(rawSql);
    if (!stmts.length) {
      throw new Error('اكتب أمر SQL أولاً قبل التشغيل.');
    }
    const db = cloneTablesMap(baseTablesMap);
    const results = [];

    for (const stmt of stmts) {
      if (/^SELECT\b/i.test(stmt)) {
        results.push(executeSelectStmt(stmt, db));
      } else if (/^INSERT\b/i.test(stmt)) {
        results.push(executeInsertStmt(stmt, db));
      } else if (/^UPDATE\b/i.test(stmt)) {
        results.push(executeUpdateStmt(stmt, db));
      } else if (/^DELETE\b/i.test(stmt)) {
        results.push(executeDeleteStmt(stmt, db));
      } else if (/^ALTER\b/i.test(stmt)) {
        results.push(executeAlterStmt(stmt, db));
      } else {
        const firstWord = stmt.split(/\s+/)[0];
        throw new Error(`الأمر "${firstWord}" غير مدعوم في هذا التمرين. استخدم أوامر SELECT أو INSERT أو UPDATE أو DELETE أو ALTER TABLE.`);
      }
    }

    return { db, results, last: results[results.length - 1] };
  }

  /* ---------- 5. CONCEPT-DRIVEN GRADER ---------- */

  function normalizeCell(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'number') return Number(v.toFixed(2));
    return String(v).toLowerCase();
  }

  function serializeRows(rows, ordered) {
    const norm = rows.map(r => r.map(normalizeCell));
    if (ordered) return JSON.stringify(norm);
    return JSON.stringify(norm.map(r => JSON.stringify(r)).sort());
  }

  function serializeDbState(db) {
    const snap = {};
    for (const k of Object.keys(db).sort()) {
      const t = db[k];
      const colsLower = t.cols.map(c => c.toLowerCase());
      const rowsNorm = t.rows.map(r => t.cols.map(c => normalizeCell(r[c]))).map(r => JSON.stringify(r)).sort();
      snap[k] = {
        cols: colsLower,
        colTypes: t.colTypes || {},
        rows: rowsNorm
      };
    }
    return JSON.stringify(snap);
  }

  /**
   * Grades a student SQL submission against an expected reference SQL on a fresh sandbox.
   * Options: { userSql, expectedSql, tablesMap, orderMatters }
   */
  function gradeSubmission(opts) {
    const { userSql, expectedSql, tablesMap } = opts;
    if (!userSql || !userSql.trim()) {
      return { ok: false, msg: 'اكتب أمر SQL أولاً قبل التشغيل.', liveTable: null };
    }

    const expRun = executeScript(expectedSql, tablesMap);
    const expLast = expRun.last;

    let userRun;
    try {
      userRun = executeScript(userSql, tablesMap);
    } catch (err) {
      return { ok: false, msg: err.message || 'خطأ في صيغة الاستعلام.', liveTable: null };
    }
    const userLast = userRun.last;

    // 1. SELECT grading: Result-set equivalence
    if (expLast.kind === 'select') {
      if (userLast.kind !== 'select') {
        return {
          ok: false,
          msg: 'المطلوب في هذا التمرين استعلام عرض بيانات يبدأ بـ SELECT.',
          liveTable: null
        };
      }

      const liveTable = { headers: userLast.headers, rows: userLast.rows };
      const orderMatters = typeof opts.orderMatters === 'boolean'
        ? opts.orderMatters
        : (expLast.hasOrder && !expLast.hasTop);

      const exactMatch = serializeRows(userLast.rows, orderMatters) === serializeRows(expLast.rows, orderMatters);
      if (exactMatch) {
        return {
          ok: true,
          msg: `ممتاز! ناتج استعلامك مطابق 100% للنتيجة المطلوبة (${userLast.rows.length} صفوف).`,
          liveTable
        };
      }

      // Helpful diagnostic feedback
      const uCols = userLast.headers.length;
      const eCols = expLast.headers.length;
      if (uCols !== eCols) {
        return {
          ok: false,
          msg: `عدد الأعمدة في الناتج (${uCols}) مختلف عن المطلوب (${eCols}). راجع الأعمدة المحددة بعد SELECT.`,
          liveTable
        };
      }
      if (userLast.rows.length !== expLast.rows.length) {
        return {
          ok: false,
          msg: `تم تنفيذ الاستعلام (${userLast.rows.length} صفوف)، لكن الناتج المطلوب (${expLast.rows.length} صفوف). راجع شرط WHERE أو GROUP BY / HAVING أو DISTINCT / TOP.`,
          liveTable
        };
      }
      if (orderMatters && serializeRows(userLast.rows, false) === serializeRows(expLast.rows, false)) {
        return {
          ok: false,
          msg: 'الصفوف والقيم صحيحة، لكن الترتيب مختلف عن المطلوب — راجع جملة ORDER BY (ASC / DESC).',
          liveTable
        };
      }
      return {
        ok: false,
        msg: 'تم تنفيذ الاستعلام لكن القيم الناتجة تختلف عن المطلوب. راجع الأعمدة أو الشرط وجرّب مرة أخرى.',
        liveTable
      };
    }

    // 2. DML & DDL grading: Sandbox state equivalence
    const expCmds = expRun.results.map(r => r.cmd);
    const userCmds = userRun.results.map(r => r.cmd);

    if (expCmds[0] !== userCmds[0]) {
      return {
        ok: false,
        msg: `المطلوب في هذا التمرين استخدام أمر ${expCmds[0]} وليس ${userCmds[0]}.`,
        liveTable: userLast.headers ? { headers: userLast.headers, rows: userLast.rows } : null
      };
    }

    // Safety check: missing WHERE on UPDATE/DELETE when expected had WHERE
    for (let i = 0; i < expRun.results.length; i++) {
      const er = expRun.results[i];
      const ur = userRun.results[i];
      if ((er.cmd === 'UPDATE' || er.cmd === 'DELETE') && er.hadWhere && ur && !ur.hadWhere) {
        return {
          ok: false,
          msg: `تنبيه مهم! نسيت شرط WHERE في جملة ${er.cmd} — بدون WHERE سيتم تعديل/حذف كل صفوف الجدول!`,
          liveTable: { headers: ur.headers, rows: ur.rows }
        };
      }
    }

    const liveTable = userLast.headers
      ? { headers: userLast.headers, rows: userLast.rows, title: `جدول ${userLast.table} بعد التنفيذ:` }
      : null;

    if (serializeDbState(userRun.db) === serializeDbState(expRun.db)) {
      const labelMap = { INSERT: 'الإضافة (INSERT)', UPDATE: 'التعديل (UPDATE)', DELETE: 'الحذف (DELETE)', ALTER: 'تعديل الهيكل (ALTER TABLE)' };
      const label = labelMap[expLast.cmd] || expLast.cmd;
      return {
        ok: true,
        msg: `ممتاز! أمر ${label} صحيح 100% وحالة الجدول الناتجة مطابقة للمطلوب.`,
        liveTable
      };
    }

    if (expRun.results.length > 1 && userRun.results.length < expRun.results.length) {
      return {
        ok: false,
        msg: `هذا السؤال يتطلب ${expRun.results.length} أوامر SQL مفصولة بفاصلة منقوطة (;) — تأكد من تنفيذ كل الخطوات المطلوبة.`,
        liveTable
      };
    }

    return {
      ok: false,
      msg: 'تم تنفيذ الأمر لكن النتيجة على الجدول تختلف عن المطلوب. راجع اسم الجدول أو العمود أو القيم أو شرط WHERE.',
      liveTable
    };
  }

  return {
    splitSqlStatements,
    cloneTablesMap,
    buildTablesMapFromLab,
    executeScript,
    gradeSubmission
  };
});

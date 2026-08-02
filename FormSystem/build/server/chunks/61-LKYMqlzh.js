import { f as fail, e as error } from './index-4sqywP0I.js';
import { h as hasPermission } from './role-BtHtxK6P.js';
import { k as sqlite, d as db } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const SYSTEM_PATTERNS = [/^sqlite_/, /^__drizzle/, /^_cf_/];
const SYSTEM_NAMES = /* @__PURE__ */ new Set(["conversion_sets", "sql_queries", "system_settings"]);
function isSystemTable(name) {
  return SYSTEM_PATTERNS.some((p) => p.test(name)) || SYSTEM_NAMES.has(name);
}
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_PREVIEW_ROWS = 5;
function safeIdent(s) {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(s)) throw new Error(`無効な識別子: ${s}`);
  return s;
}
function parseCsvLine(line, delimiter, quote = '"') {
  const result = [];
  let current = "";
  let inQuote = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuote) {
      if (c === quote && line[i + 1] === quote) {
        current += quote;
        i++;
      } else if (c === quote) inQuote = false;
      else current += c;
    } else {
      if (c === quote) inQuote = true;
      else if (c === delimiter) {
        result.push(current);
        current = "";
      } else current += c;
    }
  }
  result.push(current);
  return result;
}
function parseFixedLine(line, fields) {
  return fields.map((f) => {
    const s = line.substring(f.start, f.start + f.length);
    return f.trim ? s.trim() : s;
  });
}
const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (locals.user.role !== "admin" && !hasPermission(locals.user.role, "tables.view")) error(403);
  const tableRows = db.all(sql`SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`);
  const tables = tableRows.map((r) => r.name).filter((n) => !isSystemTable(n)).map((name) => {
    const cols = db.all(sql.raw(`PRAGMA table_info("${name}")`));
    return { name, columns: cols.map((c) => ({ name: c.name, type: c.type, pk: c.pk === 1 })) };
  });
  return { tables };
};
const actions = {
  /** Step1→2: ファイルをパースして列名 + プレビュー行を返す */
  parse: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, "tables.view"))
      return fail(403);
    const fd = await request.formData();
    const format = String(fd.get("format") ?? "csv");
    const delimiter = String(fd.get("delimiter") ?? ",");
    const hasHeader = fd.get("hasHeader") === "true";
    const encoding = String(fd.get("encoding") ?? "utf-8");
    const file = fd.get("file");
    if (!file || file.size === 0) return fail(400, { parseError: "ファイルを選択してください" });
    if (file.size > MAX_FILE_BYTES) return fail(400, { parseError: "ファイルサイズが上限（10MB）を超えています" });
    const buffer = await file.arrayBuffer();
    let text;
    try {
      const enc = encoding === "shift_jis" ? "shift_jis" : "utf-8";
      text = new TextDecoder(enc, { fatal: false }).decode(buffer);
    } catch {
      return fail(400, { parseError: "文字コードの変換に失敗しました" });
    }
    if (text.charCodeAt(0) === 65279) text = text.slice(1);
    const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
    if (lines.length === 0) return fail(400, { parseError: "ファイルが空です" });
    if (format === "csv") {
      const dlm = delimiter === "tab" ? "	" : delimiter;
      const firstRow = parseCsvLine(lines[0], dlm);
      const headers = hasHeader ? firstRow : firstRow.map((_, i) => `col${i + 1}`);
      const dataLines = hasHeader ? lines.slice(1) : lines;
      const preview = dataLines.slice(0, MAX_PREVIEW_ROWS).map((l) => parseCsvLine(l, dlm));
      return {
        parsed: true,
        format,
        delimiter,
        hasHeader,
        encoding,
        fileContent: text,
        headers,
        preview,
        totalRows: dataLines.length
      };
    } else {
      const preview = lines.slice(0, MAX_PREVIEW_ROWS).map((l) => [l]);
      return {
        parsed: true,
        format,
        delimiter,
        hasHeader: false,
        encoding,
        fileContent: text,
        headers: ["（行全体）"],
        preview,
        totalRows: lines.length
      };
    }
  },
  /** Step3: 実際のインポート実行 */
  import: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, "tables.view"))
      return fail(403);
    const fd = await request.formData();
    const tableName = String(fd.get("tableName") ?? "").trim();
    const format = String(fd.get("format") ?? "csv");
    const delimiter = String(fd.get("delimiter") ?? ",");
    const hasHeader = fd.get("hasHeader") === "true";
    String(fd.get("encoding") ?? "utf-8");
    const onError = String(fd.get("onError") ?? "skip");
    const mappings = JSON.parse(String(fd.get("mappings") ?? "[]"));
    const fixedDefs = format === "fixed" ? JSON.parse(String(fd.get("fixedDefs") ?? "[]")) : [];
    const fileContent = String(fd.get("fileContent") ?? "");
    if (!tableName) return fail(400, { importError: "テーブルを選択してください" });
    if (!fileContent) return fail(400, { importError: "ファイルコンテンツが空です。Step1から再実行してください" });
    if (!mappings.length && !fixedDefs.length) return fail(400, { importError: "カラムマッピングが設定されていません" });
    try {
      safeIdent(tableName);
    } catch {
      return fail(400, { importError: "無効なテーブル名" });
    }
    let text = fileContent;
    const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
    const dataLines = format === "csv" && hasHeader ? lines.slice(1) : lines;
    const dbCols = format === "fixed" ? fixedDefs.map((d) => d.dbCol) : mappings.map((m) => m.dbCol);
    const colsStr = dbCols.map((c) => `"${safeIdent(c)}"`).join(", ");
    const placeholders = dbCols.map(() => "?").join(", ");
    const insertSql = `INSERT INTO "${safeIdent(tableName)}" (${colsStr}) VALUES (${placeholders})`;
    const stmt = sqlite.prepare(insertSql);
    let successCount = 0;
    let errorCount = 0;
    const errorRows = [];
    const dlm = delimiter === "tab" ? "	" : delimiter;
    const doInsert = sqlite.transaction(() => {
      for (let i = 0; i < dataLines.length; i++) {
        const line = dataLines[i];
        try {
          let values;
          if (format === "fixed") {
            const cells = parseFixedLine(line, fixedDefs.map((d) => ({ start: d.start, length: d.length, trim: d.trim })));
            values = cells;
          } else {
            const cells = parseCsvLine(line, dlm);
            values = mappings.map((m) => {
              if (typeof m.fileCol === "number") return cells[m.fileCol] ?? null;
              return null;
            });
          }
          stmt.run(...values);
          successCount++;
        } catch (e) {
          errorCount++;
          errorRows.push({ row: i + (hasHeader ? 2 : 1), msg: String(e) });
          if (onError === "stop") throw new Error(`行 ${i + 1}: ${e}`);
        }
      }
    });
    try {
      doInsert();
    } catch (e) {
      return fail(400, {
        importError: String(e),
        importResult: { success: successCount, error: errorCount, errorRows }
      });
    }
    return {
      importResult: {
        success: successCount,
        error: errorCount,
        errorRows: errorRows.slice(0, 20)
      }
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 61;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-aPvjgXJt.js')).default;
const server_id = "src/routes/(admin)/import/+page.server.ts";
const imports = ["_app/immutable/nodes/61.BiemN_zP.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/CYkRceSp.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = ["_app/immutable/assets/61.UMatE18A.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=61-LKYMqlzh.js.map

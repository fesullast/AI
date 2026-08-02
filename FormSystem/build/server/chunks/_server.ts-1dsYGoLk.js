import { e as error } from './index-4sqywP0I.js';
import { d as db } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function safeIdent(s) {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(s)) throw new Error("Invalid identifier");
  return s;
}
function escapeCsv(val) {
  if (val == null) return "";
  const s = String(val);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}
const GET = async ({ url, locals }) => {
  if (!locals.user) error(401, "Unauthorized");
  const tableName = url.searchParams.get("table") ?? "";
  if (!tableName) error(400, "table パラメータが必要です");
  try {
    const safe = safeIdent(tableName);
    const cols = db.all(sql.raw(`PRAGMA table_info("${safe}")`));
    if (cols.length === 0) error(404, `テーブル "${tableName}" が見つかりません`);
    const rows = db.all(sql.raw(`SELECT * FROM "${safe}"`));
    const header = cols.map((c) => escapeCsv(c.name)).join(",");
    const body = rows.map((row) => cols.map((c) => escapeCsv(row[c.name])).join(",")).join("\n");
    const csv = header + "\n" + body;
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${safe}_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv"`
      }
    });
  } catch (e) {
    if (e.status) throw e;
    error(400, String(e));
  }
};

export { GET };
//# sourceMappingURL=_server.ts-1dsYGoLk.js.map

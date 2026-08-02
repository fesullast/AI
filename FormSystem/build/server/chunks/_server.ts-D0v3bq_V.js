import { e as error, j as json } from './index-4sqywP0I.js';
import { d as db } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function isSafeTableName(name) {
  return /^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(name);
}
const EXCLUDE_PATTERNS = [
  /^sqlite_/,
  /^__drizzle/,
  /^_cf_/
];
function isUserTable(name) {
  return !EXCLUDE_PATTERNS.some((p) => p.test(name));
}
const GET = async ({ url, locals }) => {
  if (!locals.user) error(401, "認証が必要です");
  const tableName = url.searchParams.get("table");
  if (!tableName) {
    const rows = db.all(
      sql`SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`
    );
    const tables = rows.map((r) => r.name).filter(isUserTable);
    return json({ tables });
  }
  if (!isSafeTableName(tableName)) {
    error(400, "テーブル名が無効です");
  }
  const cols = db.all(
    sql.raw(`PRAGMA table_info("${tableName}")`)
  );
  if (cols.length === 0) {
    error(404, `テーブル "${tableName}" が見つかりません`);
  }
  const columns = cols.map((c) => ({
    name: c.name,
    label: c.name,
    type: mapSqliteType(c.type),
    pk: c.pk === 1,
    notnull: c.notnull === 1,
    dfltValue: c.dflt_value
  }));
  return json({ table: tableName, columns });
};
function mapSqliteType(sqlType) {
  const t = sqlType.toUpperCase();
  if (t.includes("INT") || t.includes("REAL") || t.includes("NUMERIC") || t.includes("FLOAT")) {
    return "number";
  }
  if (t.includes("DATE") || t.includes("TIME")) {
    return "date";
  }
  return "text";
}

export { GET };
//# sourceMappingURL=_server.ts-D0v3bq_V.js.map

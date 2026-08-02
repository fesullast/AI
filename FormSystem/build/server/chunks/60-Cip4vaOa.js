import { f as fail, e as error } from './index-4sqywP0I.js';
import { h as hasPermission } from './role-BtHtxK6P.js';
import { v as validateSelectSql, r as runSqlQuery, d as deleteSqlQuery, u as updateSqlQuery, c as createSqlQuery, l as listSqlQueries } from './sql-query-CKlCkTiR.js';
import { d as db, y as externalDbConnections } from './index-CiCsy5kU.js';
import { asc, sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const PERM = "sql.edit";
const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (!hasPermission(locals.user.role, PERM) && locals.user.role !== "admin") error(403);
  const queries = await listSqlQueries();
  const extDbList = await db.select({
    id: externalDbConnections.id,
    name: externalDbConnections.name,
    dbType: externalDbConnections.dbType,
    category: externalDbConnections.category
  }).from(externalDbConnections).orderBy(asc(externalDbConnections.name)).all();
  const HIDDEN = /^(sqlite_|__drizzle|_cf_)/;
  const tableRows = db.all(sql`SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`);
  const tables = tableRows.map((r) => r.name).filter((n) => !HIDDEN.test(n)).map((name) => {
    const cols = db.all(sql.raw(`PRAGMA table_info("${name}")`));
    return { name, columns: cols.map((c) => ({ name: c.name, type: c.type })) };
  });
  return { queries, extDbList, tables };
};
const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, PERM))
      return fail(403);
    const fd = await request.formData();
    const name = String(fd.get("name") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim() || void 0;
    const sqlText = String(fd.get("sqlText") ?? "").trim();
    const cacheTtlSec = parseInt(String(fd.get("cacheTtlSec") ?? "0"), 10);
    const externalDbId = fd.get("externalDbId") ? parseInt(String(fd.get("externalDbId")), 10) : void 0;
    if (!name) return fail(400, { error: "名前は必須です" });
    if (!sqlText) return fail(400, { error: "SQL は必須です" });
    try {
      await createSqlQuery({ name, description, sqlText, cacheTtlSec: isNaN(cacheTtlSec) ? 0 : cacheTtlSec, externalDbId: externalDbId && !isNaN(externalDbId) ? externalDbId : void 0 });
      return { success: true };
    } catch (e) {
      return fail(400, { error: String(e) });
    }
  },
  update: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, PERM))
      return fail(403);
    const fd = await request.formData();
    const id = parseInt(String(fd.get("id") ?? ""), 10);
    const name = String(fd.get("name") ?? "").trim() || void 0;
    const description = String(fd.get("description") ?? "").trim() || void 0;
    const sqlText = String(fd.get("sqlText") ?? "").trim() || void 0;
    const cacheTtlSec = parseInt(String(fd.get("cacheTtlSec") ?? "0"), 10);
    const externalDbId = fd.get("externalDbId") ? parseInt(String(fd.get("externalDbId")), 10) : void 0;
    if (!id) return fail(400, { error: "無効なID" });
    try {
      await updateSqlQuery(id, { name, description, sqlText, cacheTtlSec: isNaN(cacheTtlSec) ? 0 : cacheTtlSec, externalDbId: externalDbId && !isNaN(externalDbId) ? externalDbId : null });
      return { success: true };
    } catch (e) {
      return fail(400, { error: String(e) });
    }
  },
  delete: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, PERM))
      return fail(403);
    const fd = await request.formData();
    const id = parseInt(String(fd.get("id") ?? ""), 10);
    if (!id) return fail(400, { error: "無効なID" });
    try {
      await deleteSqlQuery(id);
      return { success: true };
    } catch (e) {
      return fail(400, { error: String(e) });
    }
  },
  /** テスト実行（プレビュー用、最大10行） */
  test: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin" && !hasPermission(locals.user.role, PERM))
      return fail(403);
    const fd = await request.formData();
    const sqlText = String(fd.get("sqlText") ?? "").trim();
    if (!sqlText) return fail(400, { testError: "SQL を入力してください" });
    try {
      validateSelectSql(sqlText);
      const rows = runSqlQuery(-1, sqlText, 0, {});
      return { testRows: rows.slice(0, 10), testColumns: rows.length ? Object.keys(rows[0]) : [] };
    } catch (e) {
      return fail(400, { testError: String(e) });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 60;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Bj9iuErl.js')).default;
const server_id = "src/routes/(admin)/sql/+page.server.ts";
const imports = ["_app/immutable/nodes/60.COmD7Bty.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/CYkRceSp.js"];
const stylesheets = ["_app/immutable/assets/60.B99aI4we.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=60-Cip4vaOa.js.map

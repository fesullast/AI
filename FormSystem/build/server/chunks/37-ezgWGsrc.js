import { f as fail, e as error } from './index-4sqywP0I.js';
import { h as hasPermission, P as PERMISSIONS } from './role-BtHtxK6P.js';
import { d as db } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const SYSTEM_PATTERNS = [/^sqlite_/, /^__drizzle/, /^_cf_/, /^backup_/i, /[_-]backup$/i, /[_-]bak$/i];
const SYSTEM_NAMES = /* @__PURE__ */ new Set([
  "conversion_sets",
  "sql_queries",
  "system_settings",
  "external_db_connections"
]);
function isSystemTable(name) {
  return SYSTEM_PATTERNS.some((p) => p.test(name)) || SYSTEM_NAMES.has(name);
}
const APP_TABLES = /* @__PURE__ */ new Set([
  "users",
  "categories",
  "form_definitions",
  "form_entries",
  "notification_templates",
  "computed_formulas",
  "role_permissions",
  "category_access",
  "conversion_sets",
  "sql_queries",
  "system_settings",
  "external_db_connections",
  // 追加システムテーブル（13テーブル）
  "api_keys",
  "audit_logs",
  "entry_comments",
  "entry_edit_requests",
  "form_reactions",
  "form_review_comments",
  "form_versions",
  "gdpr_deletion_requests",
  "scheduled_exports",
  "sla_settings",
  "team_workspaces",
  "workspace_forms",
  "workspace_members",
  // チーム・判定条件
  "teams",
  "team_members",
  "team_announcements",
  "judgment_rule_sets",
  "judgment_conditions",
  // PP同意・規約
  "pp_consent_logs",
  "terms_versions",
  // その他システムテーブル
  "csp_violations",
  "form_discussions",
  // 繰り返しグループの子エントリ（#49）
  "form_entry_children"
]);
function safeIdent(s) {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(s)) throw new Error(`無効な識別子: ${s}`);
  return s;
}
const VALID_TYPES = ["TEXT", "INTEGER", "REAL", "BLOB", "NUMERIC"];
function safeType(t) {
  const upper = t.toUpperCase().trim();
  if (!VALID_TYPES.includes(upper)) throw new Error(`無効な型: ${t}`);
  return upper;
}
const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (!hasPermission(locals.user.role, PERMISSIONS.TABLES_VIEW)) error(403, "アクセス権がありません");
  const tableRows = db.all(sql`SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`);
  const allNames = tableRows.map((r) => r.name).filter((n) => !isSystemTable(n));
  const tables = allNames.map((tableName) => {
    const cols = db.all(sql.raw(`PRAGMA table_info("${tableName}")`));
    const indexes = db.all(sql.raw(`PRAGMA index_list("${tableName}")`));
    return {
      name: tableName,
      columns: cols,
      indexes,
      isApp: APP_TABLES.has(tableName),
      // アプリ管理テーブル
      isUser: !APP_TABLES.has(tableName)
      // ユーザー作成テーブル
    };
  });
  return { tables };
};
const actions = {
  /** テーブル新規作成 */
  createTable: async ({ request, locals }) => {
    if (locals.user.role !== "admin") return fail(403);
    const fd = await request.formData();
    const tableName = String(fd.get("tableName") ?? "").trim();
    const colNames = fd.getAll("colName").map(String);
    const colTypes = fd.getAll("colType").map(String);
    const colNotNull = fd.getAll("colNotNull").map(String);
    if (!tableName) return fail(400, { createError: "テーブル名は必須です" });
    try {
      const safeName = safeIdent(tableName);
      if (colNames.length === 0 || colNames.every((n) => !n.trim())) {
        return fail(400, { createError: "カラムを1つ以上追加してください" });
      }
      const colDefs = colNames.map((name, i) => {
        if (!name.trim()) return null;
        const type = safeType(colTypes[i] ?? "TEXT");
        const notNull = colNotNull[i] === "on" ? " NOT NULL" : "";
        return `  "${safeIdent(name)}" ${type}${notNull}`;
      }).filter(Boolean).join(",\n");
      db.run(sql.raw(
        `CREATE TABLE IF NOT EXISTS "${safeName}" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
${colDefs}
)`
      ));
      return { createSuccess: `テーブル「${safeName}」を作成しました` };
    } catch (e) {
      return fail(400, { createError: String(e) });
    }
  },
  /** カラム追加（ALTER TABLE）*/
  addColumn: async ({ request, locals }) => {
    if (locals.user.role !== "admin") return fail(403);
    const fd = await request.formData();
    const tableName = String(fd.get("tableName") ?? "").trim();
    const colName = String(fd.get("colName") ?? "").trim();
    const colType = String(fd.get("colType") ?? "TEXT").trim();
    try {
      db.run(sql.raw(
        `ALTER TABLE "${safeIdent(tableName)}" ADD COLUMN "${safeIdent(colName)}" ${safeType(colType)}`
      ));
      return { alterSuccess: `カラム「${colName}」を追加しました` };
    } catch (e) {
      return fail(400, { alterError: String(e) });
    }
  },
  /** テーブル削除（ユーザーテーブルのみ）*/
  dropTable: async ({ request, locals }) => {
    if (locals.user.role !== "admin") return fail(403);
    const fd = await request.formData();
    const tableName = String(fd.get("tableName") ?? "").trim();
    if (APP_TABLES.has(tableName)) return fail(400, { dropError: "アプリ管理テーブルは削除できません" });
    try {
      db.run(sql.raw(`DROP TABLE IF EXISTS "${safeIdent(tableName)}"`));
      return { dropSuccess: `テーブル「${tableName}」を削除しました` };
    } catch (e) {
      return fail(400, { dropError: String(e) });
    }
  },
  /** テーブルデータ → CSV エクスポート（レスポンスはAPIで別途）*/
  exportCsv: async ({ request }) => {
    return {};
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 37;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B17OoYtK.js')).default;
const server_id = "src/routes/(admin)/tables/+page.server.ts";
const imports = ["_app/immutable/nodes/37.CCz7Sdyt.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = ["_app/immutable/assets/37.Y8nrtfhH.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=37-ezgWGsrc.js.map

import { f as fail } from './index-4sqywP0I.js';
import { b as backupDatabase } from './backup-Bzu5dRwN.js';
import { l as listForms } from './form-DeWeT82d.js';
import { d as db } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'node:fs';
import 'node:path';
import 'zod';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'drizzle-orm/sqlite-core';

const SYSTEM_PATTERNS = [/^sqlite_/, /^__drizzle/, /^_cf_/, /^backup_/i, /[_-]backup$/i, /[_-]bak$/i];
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
  "workspace_members"
]);
const load = async () => {
  const tableRows = db.all(sql`SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`);
  const tables = tableRows.map((r) => r.name).filter((n) => !SYSTEM_PATTERNS.some((p) => p.test(n)) && !APP_TABLES.has(n));
  const tableCounts = {};
  for (const t of tables) {
    try {
      const row = db.get(sql.raw(`SELECT COUNT(*) as cnt FROM "${t}"`));
      tableCounts[t] = row?.cnt ?? 0;
    } catch {
      tableCounts[t] = 0;
    }
  }
  return { forms: await listForms(), tables, tableCounts };
};
const actions = {
  runBackup: async () => {
    try {
      const { filename } = await backupDatabase();
      return { success: true, message: `バックアップ完了: ${filename}` };
    } catch (e) {
      return fail(500, { error: "バックアップに失敗しました", detail: String(e) });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 5;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DgBsFLqB.js')).default;
const server_id = "src/routes/(admin)/backup/+page.server.ts";
const imports = ["_app/immutable/nodes/5.CeTBfJAm.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/5.C6MGp37i.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=5-CgDZPP7v.js.map

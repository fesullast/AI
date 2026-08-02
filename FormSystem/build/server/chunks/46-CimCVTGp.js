import { k as sqlite } from './index-CiCsy5kU.js';
import { f as fail } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';
import './utils-BAX50FA_.js';

const load = async () => {
  const tables = sqlite.prepare(
    `SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`
  ).all();
  const tableStats = tables.map((t) => {
    try {
      const r = sqlite.prepare(`SELECT count(*) as c FROM "${t.name}"`).get();
      const info = sqlite.prepare(`PRAGMA table_info("${t.name}")`).all();
      return { name: t.name, rowCount: r.c, columns: info.length };
    } catch {
      return { name: t.name, rowCount: 0, columns: 0 };
    }
  });
  const pageCount = sqlite.prepare(`PRAGMA page_count`).get().page_count;
  const pageSize = sqlite.prepare(`PRAGMA page_size`).get().page_size;
  const dbSizeMb = (pageCount * pageSize / 1024 / 1024).toFixed(2);
  return { tableStats, dbSizeMb };
};
const actions = {
  vacuum: async () => {
    try {
      sqlite.exec("VACUUM");
      return { success: true, message: "VACUUM完了しました。DBファイルが最適化されました。" };
    } catch (e) {
      return fail(500, { error: String(e) });
    }
  },
  analyze: async () => {
    try {
      sqlite.exec("ANALYZE");
      return { success: true, message: "ANALYZE完了しました。クエリプランナーが更新されました。" };
    } catch (e) {
      return fail(500, { error: String(e) });
    }
  },
  integrity: async () => {
    try {
      const result = sqlite.prepare("PRAGMA integrity_check").all();
      const ok = result.every((r) => r.integrity_check === "ok");
      return { success: true, message: ok ? "インテグリティチェック: 問題なし" : `問題あり: ${result.map((r) => r.integrity_check).join(", ")}` };
    } catch (e) {
      return fail(500, { error: String(e) });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 46;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BlIce0P9.js')).default;
const server_id = "src/routes/(admin)/settings/db-tools/+page.server.ts";
const imports = ["_app/immutable/nodes/46.BNGZNLwR.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=46-CimCVTGp.js.map

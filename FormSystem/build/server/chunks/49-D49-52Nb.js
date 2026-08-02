import { s as systemSettings, g as getDb } from './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async () => {
  const db = getDb();
  const settings = await db.select().from(systemSettings);
  const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  return {
    sentryDsn: map["sentry_dsn"] ?? "",
    sentryEnv: map["sentry_env"] ?? "production",
    errorEnabled: map["error_monitoring_enabled"] === "1"
  };
};
const actions = {
  save: async ({ request }) => {
    const db = getDb();
    const fd = await request.formData();
    const dsn = fd.get("sentryDsn")?.trim() ?? "";
    const env = fd.get("sentryEnv")?.trim() ?? "production";
    const enabled = fd.get("enabled") === "on";
    for (const [key, value] of [
      ["sentry_dsn", dsn],
      ["sentry_env", env],
      ["error_monitoring_enabled", enabled ? "1" : "0"]
    ]) {
      db.insert(systemSettings).values({ key, value, description: "エラー監視設定" }).onConflictDoUpdate({ target: systemSettings.key, set: { value } }).run();
    }
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 49;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-ColiqMCh.js')).default;
const server_id = "src/routes/(admin)/settings/error-monitoring/+page.server.ts";
const imports = ["_app/immutable/nodes/49.C_WFoEzB.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=49-D49-52Nb.js.map

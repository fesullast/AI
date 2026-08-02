import { f as fail } from './index-4sqywP0I.js';
import { a as guardAdmin, r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function getSetting(key) {
  return db.select().from(systemSettings).where(eq(systemSettings.key, key)).get()?.value ?? "";
}
function upsertSetting(key, value, description) {
  db.insert(systemSettings).values({ key, value, description }).onConflictDoUpdate({ target: systemSettings.key, set: { value } }).run();
}
const load = async ({ locals }) => {
  requireAdmin(locals);
  return {
    rl: {
      enabled: getSetting("rl_enabled") === "1",
      windowSec: Number(getSetting("rl_window_sec") || 60),
      maxRequests: Number(getSetting("rl_max_requests") || 60),
      submitWindowSec: Number(getSetting("rl_submit_window_sec") || 60),
      maxSubmits: Number(getSetting("rl_max_submits") || 5),
      banDurationSec: Number(getSetting("rl_ban_duration_sec") || 300)
    }
  };
};
const actions = {
  save: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const enabled = fd.get("enabled") === "1";
    const windowSec = Math.max(1, Number(fd.get("windowSec") || 60));
    const maxRequests = Math.max(1, Number(fd.get("maxRequests") || 60));
    const submitWindowSec = Math.max(1, Number(fd.get("submitWindowSec") || 60));
    const maxSubmits = Math.max(1, Number(fd.get("maxSubmits") || 5));
    const banDurationSec = Math.max(0, Number(fd.get("banDurationSec") || 300));
    if (isNaN(windowSec) || isNaN(maxRequests) || isNaN(submitWindowSec) || isNaN(maxSubmits) || isNaN(banDurationSec)) {
      return fail(400, { error: "無効な数値が含まれています" });
    }
    upsertSetting("rl_enabled", enabled ? "1" : "0", "レート制限: 有効フラグ");
    upsertSetting("rl_window_sec", String(windowSec), "レート制限: 一般ウィンドウ(秒)");
    upsertSetting("rl_max_requests", String(maxRequests), "レート制限: 一般最大リクエスト数");
    upsertSetting("rl_submit_window_sec", String(submitWindowSec), "レート制限: 送信ウィンドウ(秒)");
    upsertSetting("rl_max_submits", String(maxSubmits), "レート制限: 最大送信回数");
    upsertSetting("rl_ban_duration_sec", String(banDurationSec), "レート制限: BAN 持続時間(秒)");
    return { saved: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 43;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DL7ag1de.js')).default;
const server_id = "src/routes/(admin)/settings/rate-limit/+page.server.ts";
const imports = ["_app/immutable/nodes/43.ygiypXcU.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/43.Dg97iNrl.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=43-vkL0abB4.js.map

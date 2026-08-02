import { f as fail } from './index-4sqywP0I.js';
import { existsSync } from 'node:fs';
import { a as guardAdmin, r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function getAllSettings() {
  return db.select().from(systemSettings).all();
}
function getSetting(key) {
  return db.select().from(systemSettings).where(eq(systemSettings.key, key)).get();
}
function checkAllSettings(settings) {
  const map = new Map(settings.map((s) => [s.key, s.value ?? ""]));
  const items = [];
  const apiKey = map.get("weather_api_key") ?? "";
  items.push(
    apiKey ? { id: "weather_api_key", label: "🌤 天気 API キー", status: "ok", message: "設定済み" } : { id: "weather_api_key", label: "🌤 天気 API キー", status: "warn", message: "未設定 — 天気フィールドは動作しません" }
  );
  const pathsRaw = map.get("allowed_paths") ?? "[]";
  try {
    const arr = JSON.parse(pathsRaw);
    if (!Array.isArray(arr)) {
      items.push({ id: "allowed_paths", label: "📂 許可パス", status: "error", message: "JSON 配列形式ではありません" });
    } else if (arr.length === 0) {
      items.push({ id: "allowed_paths", label: "📂 許可パス", status: "info", message: "未設定（ファイル検索フィールドは無効）" });
    } else {
      const missing = arr.filter((p) => typeof p === "string" && !existsSync(p));
      items.push(
        missing.length > 0 ? { id: "allowed_paths", label: "📂 許可パス", status: "warn", message: `存在しないパス: ${missing.join(", ")}` } : { id: "allowed_paths", label: "📂 許可パス", status: "ok", message: `${arr.length} パス設定済み（全て存在確認済み）` }
      );
    }
  } catch {
    items.push({ id: "allowed_paths", label: "📂 許可パス", status: "error", message: "JSON 形式エラー" });
  }
  const portNum = parseInt(map.get("port") ?? "5173", 10);
  if (isNaN(portNum) || portNum < 1 || portNum > 65535) {
    items.push({ id: "port", label: "🔌 ポート番号", status: "error", message: "無効な値（1〜65535 で指定）" });
  } else if (portNum < 1024) {
    items.push({ id: "port", label: "🔌 ポート番号", status: "warn", message: `${portNum} — 特権ポート（1024 未満）` });
  } else {
    items.push({ id: "port", label: "🔌 ポート番号", status: "ok", message: String(portNum) });
  }
  const hostRaw = map.get("host") ?? "";
  items.push(
    hostRaw ? { id: "host", label: "🖧 バインドホスト", status: "ok", message: hostRaw } : { id: "host", label: "🖧 バインドホスト", status: "warn", message: "未設定" }
  );
  return items;
}
const load = async ({ locals }) => {
  requireAdmin(locals);
  const allSettings = getAllSettings();
  const weatherApiKey = getSetting("weather_api_key")?.value ?? "";
  const publicFormsReadonly = getSetting("public_forms_readonly")?.value === "1";
  const settingsChecks = checkAllSettings(allSettings);
  return { weatherApiKey, allSettings, settingsChecks, publicFormsReadonly };
};
const actions = {
  saveWeatherKey: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const key = String(fd.get("weather_api_key") ?? "").trim();
    db.insert(systemSettings).values({ key: "weather_api_key", value: key, description: "OpenWeatherMap APIキー" }).onConflictDoUpdate({ target: systemSettings.key, set: { value: key } }).run();
    return { saved: true, action: "weather" };
  },
  saveSetting: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const key = String(fd.get("key") ?? "").trim();
    const value = String(fd.get("value") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();
    if (!key) return fail(400, { error: "キーは必須です", action: "setting" });
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(key)) return fail(400, { error: "キーは英字・数字・アンダースコアのみ使用可", action: "setting" });
    db.insert(systemSettings).values({ key, value, description: description || null }).onConflictDoUpdate({ target: systemSettings.key, set: { value, description: description || null } }).run();
    return { saved: true, action: "setting", savedKey: key };
  },
  deleteSetting: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const key = String(fd.get("key") ?? "").trim();
    if (!key) return fail(400, { error: "キーは必須です" });
    db.delete(systemSettings).where(eq(systemSettings.key, key)).run();
    return { saved: true, action: "delete", deletedKey: key };
  },
  togglePublicForms: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const enabled = String(fd.get("enabled") ?? "") === "on" || String(fd.get("enabled") ?? "") === "1";
    const value = enabled ? "1" : "0";
    db.insert(systemSettings).values({ key: "public_forms_readonly", value, description: "フォーム管理を未ログインで閲覧可能にする（1=有効, 0=無効・更新は常に不可）" }).onConflictDoUpdate({ target: systemSettings.key, set: { value } }).run();
    return { saved: true, action: "publicForms", publicFormsReadonly: enabled };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 40;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Dsbzbib_.js')).default;
const server_id = "src/routes/(admin)/settings/+page.server.ts";
const imports = ["_app/immutable/nodes/40.Biofwsiw.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/40.gZLFaWEQ.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=40-Dt5s_tmV.js.map

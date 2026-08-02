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

const KEY_PREFIX = "oauth2_providers";
const keyFor = (userId) => `${KEY_PREFIX}:${userId}`;
function loadProviders(userId) {
  const row = sqlite.prepare(`SELECT value FROM system_settings WHERE key=?`).get(keyFor(userId));
  if (!row) return [];
  try {
    return JSON.parse(row.value);
  } catch {
    return [];
  }
}
function saveProviders(userId, providers) {
  const val = JSON.stringify(providers);
  sqlite.prepare(`INSERT INTO system_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value`).run(keyFor(userId), val);
}
const load = async ({ locals }) => {
  if (!locals.user) return { providers: [] };
  return { providers: loadProviders(locals.user.id) };
};
const PRESETS = {
  google: {
    name: "Google",
    authorizationUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    userInfoUrl: "https://www.googleapis.com/oauth2/v3/userinfo",
    scopes: "openid email profile"
  },
  github: {
    name: "GitHub",
    authorizationUrl: "https://github.com/login/oauth/authorize",
    tokenUrl: "https://github.com/login/oauth/access_token",
    userInfoUrl: "https://api.github.com/user",
    scopes: "user:email"
  },
  microsoft: {
    name: "Microsoft",
    authorizationUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    tokenUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    userInfoUrl: "https://graph.microsoft.com/v1.0/me",
    scopes: "openid email profile"
  }
};
const actions = {
  add: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "ログインが必要です" });
    const fd = await request.formData();
    const preset = String(fd.get("preset") ?? "");
    const clientId = String(fd.get("clientId") ?? "").trim();
    const clientSecret = String(fd.get("clientSecret") ?? "").trim();
    const customName = String(fd.get("name") ?? "").trim();
    if (!clientId || !clientSecret) return fail(400, { error: "Client IDとClient Secretは必須です" });
    const base = PRESETS[preset] ?? {};
    const provider = {
      id: crypto.randomUUID(),
      name: customName || base.name || preset,
      clientId,
      clientSecret,
      scopes: String(fd.get("scopes") ?? base.scopes ?? "openid email profile"),
      authorizationUrl: String(fd.get("authorizationUrl") ?? base.authorizationUrl ?? ""),
      tokenUrl: String(fd.get("tokenUrl") ?? base.tokenUrl ?? ""),
      userInfoUrl: String(fd.get("userInfoUrl") ?? base.userInfoUrl ?? ""),
      enabled: true
    };
    const providers = loadProviders(locals.user.id);
    providers.push(provider);
    saveProviders(locals.user.id, providers);
    return { success: true };
  },
  toggle: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "ログインが必要です" });
    const fd = await request.formData();
    const id = String(fd.get("id") ?? "");
    const providers = loadProviders(locals.user.id);
    const p = providers.find((x) => x.id === id);
    if (p) p.enabled = !p.enabled;
    saveProviders(locals.user.id, providers);
    return { success: true };
  },
  delete: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "ログインが必要です" });
    const fd = await request.formData();
    const id = String(fd.get("id") ?? "");
    const providers = loadProviders(locals.user.id).filter((x) => x.id !== id);
    saveProviders(locals.user.id, providers);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 53;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-LOxQ7A2O.js')).default;
const server_id = "src/routes/(admin)/settings/oauth-providers/+page.server.ts";
const imports = ["_app/immutable/nodes/53.D6mJcdMI.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/53.COr7fvVX.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=53-pXaeyr73.js.map

import './utils-BAX50FA_.js';
import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const DEFAULT_POLICY = {
  minLength: 8,
  requireUppercase: false,
  requireLowercase: true,
  requireNumber: true,
  requireSymbol: false,
  maxAgeDays: null
};
async function getPasswordPolicy() {
  const row = await db.query.systemSettings.findFirst({
    where: eq(systemSettings.key, "password_policy"),
    columns: { value: true }
  });
  if (!row?.value) return { ...DEFAULT_POLICY };
  try {
    return { ...DEFAULT_POLICY, ...JSON.parse(row.value) };
  } catch {
    return { ...DEFAULT_POLICY };
  }
}
async function savePasswordPolicy(policy) {
  const current = await getPasswordPolicy();
  const next = { ...current, ...policy };
  const value = JSON.stringify(next);
  await db.insert(systemSettings).values({ key: "password_policy", value }).onConflictDoUpdate({ target: systemSettings.key, set: { value } });
}
const load = async () => {
  const policy = await getPasswordPolicy();
  return { policy };
};
const actions = {
  default: async ({ request }) => {
    const fd = await request.formData();
    await savePasswordPolicy({
      minLength: Math.max(4, Number(fd.get("minLength") ?? 8)),
      requireUppercase: fd.get("requireUppercase") === "1",
      requireLowercase: fd.get("requireLowercase") === "1",
      requireNumber: fd.get("requireNumber") === "1",
      requireSymbol: fd.get("requireSymbol") === "1",
      maxAgeDays: fd.get("maxAgeDays") ? Number(fd.get("maxAgeDays")) : null
    });
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 42;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DgAUOIkX.js')).default;
const server_id = "src/routes/(admin)/settings/password-policy/+page.server.ts";
const imports = ["_app/immutable/nodes/42.CuHkOGbB.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = ["_app/immutable/assets/42.BPr-fAp1.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=42-B-0IPcJx.js.map

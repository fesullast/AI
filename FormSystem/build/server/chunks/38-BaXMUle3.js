import { e as error, f as fail } from './index-4sqywP0I.js';
import { h as hasPermission, P as PERMISSIONS } from './role-BtHtxK6P.js';
import { eq, asc } from 'drizzle-orm';
import { d as db, v as computedFormulas } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

async function listFormulas() {
  return db.select().from(computedFormulas).orderBy(asc(computedFormulas.category), asc(computedFormulas.name)).all();
}
async function createFormula(data) {
  const [row] = await db.insert(computedFormulas).values({
    ...data,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  }).returning({ id: computedFormulas.id });
  return row.id;
}
async function updateFormula(id, data) {
  await db.update(computedFormulas).set({ ...data, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(computedFormulas.id, id));
}
async function deleteFormula(id) {
  await db.delete(computedFormulas).where(eq(computedFormulas.id, id));
}
const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (!hasPermission(locals.user.role, PERMISSIONS.FORMULAS_EDIT)) error(403);
  return { formulas: await listFormulas() };
};
const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.FORMULAS_EDIT)) error(403);
    const data = await request.formData();
    const name = String(data.get("name") ?? "").trim();
    const body = String(data.get("body") ?? "").trim();
    const description = String(data.get("description") ?? "").trim() || void 0;
    const category = String(data.get("category") ?? "").trim() || "汎用";
    if (!name || !body) return fail(400, { error: "名前と関数本体は必須です", _action: "create" });
    if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name)) return fail(400, { error: "関数名は英数字とアンダースコアのみ", _action: "create" });
    try {
      await createFormula({ name, body, description, category, isEnabled: true });
    } catch (e) {
      return fail(400, { error: e.message ?? "作成失敗", _action: "create" });
    }
    return { success: true };
  },
  update: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.FORMULAS_EDIT)) error(403);
    const data = await request.formData();
    const id = Number(data.get("id"));
    const body = String(data.get("body") ?? "").trim();
    const description = String(data.get("description") ?? "").trim() || void 0;
    const category = String(data.get("category") ?? "").trim() || "汎用";
    const isEnabled = data.get("isEnabled") === "true";
    if (!id || !body) return fail(400, { error: "IDと関数本体は必須", _action: "update" });
    await updateFormula(id, { body, description, category, isEnabled });
    return { success: true, _action: "update" };
  },
  delete: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.FORMULAS_EDIT)) error(403);
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400, { error: "IDが必要" });
    await deleteFormula(id);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 38;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BA0i-Awn.js')).default;
const server_id = "src/routes/(admin)/formulas/+page.server.ts";
const imports = ["_app/immutable/nodes/38.BHkFQwag.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = ["_app/immutable/assets/38.L4Bni7Ma.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=38-BaXMUle3.js.map

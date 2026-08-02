import { e as error, f as fail } from './index-4sqywP0I.js';
import { h as hasPermission, P as PERMISSIONS } from './role-BtHtxK6P.js';
import { d as deleteConversionSet, u as updateConversionSet, c as createConversionSet, l as listConversionSets } from './conversion-DmoJYjQJ.js';
import './utils-BAX50FA_.js';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (!hasPermission(locals.user.role, PERMISSIONS.CONVERSIONS_EDIT)) error(403);
  return { sets: await listConversionSets() };
};
const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.CONVERSIONS_EDIT)) error(403);
    const data = await request.formData();
    const name = String(data.get("name") ?? "").trim();
    const description = String(data.get("description") ?? "").trim() || void 0;
    const mappingsRaw = String(data.get("mappings") ?? "[]");
    if (!name) return fail(400, { error: "区分名は必須です", _action: "create" });
    let mappings;
    try {
      mappings = JSON.parse(mappingsRaw);
    } catch {
      return fail(400, { error: "変換ルールの形式が不正です", _action: "create" });
    }
    try {
      await createConversionSet({ name, description, mappings });
    } catch (e) {
      if (e?.message?.includes("UNIQUE")) {
        return fail(400, { error: `区分名「${name}」は既に存在します`, _action: "create" });
      }
      return fail(400, { error: e?.message ?? "作成失敗", _action: "create" });
    }
    return { success: true };
  },
  update: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.CONVERSIONS_EDIT)) error(403);
    const data = await request.formData();
    const id = Number(data.get("id"));
    const name = String(data.get("name") ?? "").trim();
    const description = String(data.get("description") ?? "").trim() || void 0;
    const mappingsRaw = String(data.get("mappings") ?? "[]");
    if (!id) return fail(400, { error: "IDが不正です", _action: "update" });
    if (!name) return fail(400, { error: "区分名は必須です", _action: "update" });
    let mappings;
    try {
      mappings = JSON.parse(mappingsRaw);
    } catch {
      return fail(400, { error: "変換ルールの形式が不正です", _action: "update" });
    }
    try {
      await updateConversionSet(id, { name, description, mappings });
    } catch (e) {
      if (e?.message?.includes("UNIQUE")) {
        return fail(400, { error: `区分名「${name}」は既に存在します`, _action: "update" });
      }
      return fail(400, { error: e?.message ?? "更新失敗", _action: "update" });
    }
    return { success: true, _action: "update" };
  },
  delete: async ({ request, locals }) => {
    if (!locals.user || !hasPermission(locals.user.role, PERMISSIONS.CONVERSIONS_EDIT)) error(403);
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400, { error: "IDが必要" });
    await deleteConversionSet(id);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 59;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DPCmc-OO.js')).default;
const server_id = "src/routes/(admin)/conversions/+page.server.ts";
const imports = ["_app/immutable/nodes/59.BDr-IwN2.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = ["_app/immutable/assets/59.DzCfv2TD.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=59-CB3YmMEw.js.map

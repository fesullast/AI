import { f as fail, r as redirect } from './index-4sqywP0I.js';
import { d as duplicateForm, a as deleteForm, c as createForm, l as listForms, g as getFormGraph } from './form-DeWeT82d.js';
import { g as guardUser } from './guard-BgdeED2H.js';
import { d as db, c as categories } from './index-CiCsy5kU.js';
import { asc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'zod';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  const [forms, cats] = await Promise.all([
    listForms(),
    db.select().from(categories).orderBy(asc(categories.sortOrder)).all()
  ]);
  const graph = getFormGraph();
  return { forms, categories: cats, graph };
};
const actions = {
  create: async ({ request, locals }) => {
    const g = guardUser(locals);
    if (!g.ok) return g.response;
    const data = await request.formData();
    const title = String(data.get("title") ?? "").trim();
    const categoryId = data.get("categoryId") ? Number(data.get("categoryId")) : null;
    if (!title) return fail(400, { error: "フォーム名は必須です" });
    const id = await createForm({
      title,
      categoryId,
      definition: { fields: [] },
      createdBy: g.user.id
    });
    redirect(302, `/forms/${id}`);
  },
  delete: async ({ request, locals }) => {
    const g = guardUser(locals);
    if (!g.ok) return g.response;
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400, { error: "IDが不正です" });
    await deleteForm(id);
    return { success: true };
  },
  duplicate: async ({ request, locals }) => {
    const g = guardUser(locals);
    if (!g.ok) return g.response;
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400, { error: "IDが不正です" });
    const newId = await duplicateForm(id, g.user.id);
    redirect(302, `/forms/${newId}`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 7;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DVb97uE7.js')).default;
const server_id = "src/routes/(admin)/forms/+page.server.ts";
const imports = ["_app/immutable/nodes/7.D1ckzVoE.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/7.C9Begl1t.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=7-yMT5Zp1s.js.map

import { f as fail } from './index-4sqywP0I.js';
import { d as db, c as categories } from './index-CiCsy5kU.js';
import { eq, asc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async () => {
  const cats = db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.id)).all();
  return { categories: cats };
};
const actions = {
  /** カテゴリ作成 */
  create: async ({ request }) => {
    const data = await request.formData();
    const name = String(data.get("name") ?? "").trim();
    const color = String(data.get("color") ?? "#6366f1").trim();
    const sortOrder = Number(data.get("sortOrder") ?? 0);
    const parentIdRaw = data.get("parentId");
    const parentId = parentIdRaw ? Number(parentIdRaw) : null;
    if (!name) return fail(400, { error: "カテゴリ名は必須です", action: "create" });
    await db.insert(categories).values({ name, color, sortOrder, parentId: parentId ?? void 0 });
    return { success: true };
  },
  /** カテゴリ更新 */
  update: async ({ request }) => {
    const data = await request.formData();
    const id = Number(data.get("id"));
    const name = String(data.get("name") ?? "").trim();
    const color = String(data.get("color") ?? "#6366f1").trim();
    const sortOrder = Number(data.get("sortOrder") ?? 0);
    const parentIdRaw = data.get("parentId");
    const parentId = parentIdRaw ? Number(parentIdRaw) : null;
    if (!id) return fail(400, { error: "IDが不正です", action: "update" });
    if (!name) return fail(400, { error: "カテゴリ名は必須です", action: "update" });
    if (parentId === id) return fail(400, { error: "自分自身を親カテゴリにすることはできません", action: "update" });
    await db.update(categories).set({ name, color, sortOrder, parentId: parentId ?? void 0 }).where(eq(categories.id, id));
    return { success: true };
  },
  /** カテゴリ削除 */
  delete: async ({ request }) => {
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400, { error: "IDが不正です", action: "delete" });
    await db.update(categories).set({ parentId: void 0 }).where(eq(categories.parentId, id));
    await db.delete(categories).where(eq(categories.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 36;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-8rfU9XQV.js')).default;
const server_id = "src/routes/(admin)/categories/+page.server.ts";
const imports = ["_app/immutable/nodes/36.CV79RsAU.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/36.VHlu98Fa.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=36-B2-cVsGv.js.map

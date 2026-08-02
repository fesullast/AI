import { f as fail } from './index-4sqywP0I.js';
import { a as guardAdmin, r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, B as termsVersions } from './index-CiCsy5kU.js';
import { eq, desc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  requireAdmin(locals);
  const terms = await db.select().from(termsVersions).orderBy(desc(termsVersions.createdAt));
  return { terms };
};
const actions = {
  create: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const version = String(fd.get("version") ?? "").trim();
    const content = String(fd.get("content") ?? "").trim();
    if (!version) return fail(400, { error: "バージョンは必須です", action: "create" });
    if (!content) return fail(400, { error: "本文は必須です", action: "create" });
    try {
      await db.insert(termsVersions).values({ version, content, createdBy: locals.user?.id });
    } catch {
      return fail(409, { error: "そのバージョン番号は既に存在します", action: "create" });
    }
    return { success: true, action: "create" };
  },
  activate: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    if (!id) return fail(400, { error: "ID が必要です" });
    await db.update(termsVersions).set({ isActive: false });
    await db.update(termsVersions).set({ isActive: true }).where(eq(termsVersions.id, id));
    return { success: true, action: "activate" };
  },
  delete: async ({ request, locals }) => {
    const g = guardAdmin(locals);
    if (!g.ok) return g.response;
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    if (!id) return fail(400, { error: "ID が必要です" });
    await db.delete(termsVersions).where(eq(termsVersions.id, id));
    return { success: true, action: "delete" };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 69;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-jA3Qlquf.js')).default;
const server_id = "src/routes/(admin)/compliance/terms/+page.server.ts";
const imports = ["_app/immutable/nodes/69.D6MH4O6C.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/69.BTrA-iSR.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=69-CJXxs8fs.js.map

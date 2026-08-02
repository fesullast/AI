import { e as error } from './index-4sqywP0I.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, t as formDiscussions, f as formDefinitions } from './index-CiCsy5kU.js';
import { eq, desc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, params }) => {
  requireAdmin(locals);
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なフォームIDです");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true }
  });
  if (!form) error(404, "フォームが見つかりません");
  const threads = await db.select().from(formDiscussions).where(eq(formDiscussions.formId, formId)).orderBy(desc(formDiscussions.createdAt));
  return { form, threads };
};
const actions = {
  post: async ({ locals, params, request }) => {
    requireAdmin(locals);
    const formId = Number(params.id);
    const fd = await request.formData();
    const body = String(fd.get("body") ?? "").trim();
    const parentId = fd.get("parentId") ? Number(fd.get("parentId")) : null;
    if (!body) return { error: "本文は必須です" };
    await db.insert(formDiscussions).values({
      formId,
      body,
      parentId,
      createdBy: locals.user?.id ?? null
    });
    return { success: true };
  },
  delete: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    await db.delete(formDiscussions).where(eq(formDiscussions.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 31;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Dn4CEM2n.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/discussion/+page.server.ts";
const imports = ["_app/immutable/nodes/31.BG7ECbWY.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/31.mK1tw3Ys.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=31-CCqNereU.js.map

import { h as entryEditRequests, f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { eq, inArray } from 'drizzle-orm';
import { f as fail, e as error } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

const load = async ({ params }) => {
  const db = getDb();
  const formId = parseInt(params.id);
  if (isNaN(formId)) error(400, "無効なフォームID");
  const form = await db.query.formDefinitions.findFirst({ where: eq(formDefinitions.id, formId) });
  if (!form) error(404, "フォームが見つかりません");
  const entries = await db.select({ id: formEntries.id }).from(formEntries).where(eq(formEntries.formId, formId));
  const entryIds = entries.map((e) => e.id);
  const requests = entryIds.length > 0 ? await db.select().from(entryEditRequests).where(inArray(entryEditRequests.entryId, entryIds)) : [];
  return { form, requests };
};
const actions = {
  approve: async ({ request }) => {
    const db = getDb();
    const fd = await request.formData();
    const id = parseInt(fd.get("id"));
    if (isNaN(id)) return fail(400);
    await db.update(entryEditRequests).set({ status: "approved", reviewedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(entryEditRequests.id, id));
    return { success: true };
  },
  reject: async ({ request }) => {
    const db = getDb();
    const fd = await request.formData();
    const id = parseInt(fd.get("id"));
    if (isNaN(id)) return fail(400);
    await db.update(entryEditRequests).set({ status: "rejected", reviewedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(entryEditRequests.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 25;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-C4OYyzpP.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/edit-requests/+page.server.ts";
const imports = ["_app/immutable/nodes/25.BtanjvC6.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=25-QgVdNrHJ.js.map

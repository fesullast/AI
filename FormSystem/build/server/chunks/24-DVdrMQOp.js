import { e as error } from './index-4sqywP0I.js';
import { e as formReviewComments, f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params }) => {
  const formId = parseInt(params.id);
  if (isNaN(formId)) throw error(404);
  const db = getDb();
  const forms = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId));
  if (!forms[0]) throw error(404);
  const comments = await db.select({
    id: formReviewComments.id,
    fieldName: formReviewComments.fieldName,
    comment: formReviewComments.comment,
    status: formReviewComments.status,
    createdBy: formReviewComments.createdBy,
    createdAt: formReviewComments.createdAt,
    resolvedAt: formReviewComments.resolvedAt
  }).from(formReviewComments).where(eq(formReviewComments.formId, formId));
  return { form: forms[0], comments };
};
const actions = {
  addComment: async ({ params, request, locals }) => {
    const formId = parseInt(params.id);
    const data = await request.formData();
    const comment = data.get("comment")?.trim();
    const fieldName = data.get("fieldName")?.trim() || null;
    const userId = locals.user?.id ?? null;
    if (!comment) throw error(400, "コメントを入力してください");
    const db = getDb();
    await db.insert(formReviewComments).values({ formId, fieldName, comment, createdBy: userId });
    return { success: true };
  },
  resolve: async ({ request }) => {
    const data = await request.formData();
    const id = parseInt(data.get("id"));
    const db = getDb();
    await db.update(formReviewComments).set({ status: "resolved", resolvedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(formReviewComments.id, id));
    return { success: true };
  },
  dismiss: async ({ request }) => {
    const data = await request.formData();
    const id = parseInt(data.get("id"));
    const db = getDb();
    await db.update(formReviewComments).set({ status: "dismissed" }).where(eq(formReviewComments.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 24;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Huoo2ybn.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/review-comments/+page.server.ts";
const imports = ["_app/immutable/nodes/24.DbTnFe3Z.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=24-DVdrMQOp.js.map

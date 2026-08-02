import { e as error } from './index-4sqywP0I.js';
import { C as gdprDeletionRequests, a as formEntries, u as users, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

async function createDeletionRequest(email, reason, userId) {
  const db = getDb();
  const result = await db.insert(gdprDeletionRequests).values({
    email,
    reason: reason ?? null,
    userId: null,
    status: "pending"
  }).returning({ id: gdprDeletionRequests.id });
  return result[0];
}
async function listDeletionRequests(status) {
  const db = getDb();
  const rows = await db.select().from(gdprDeletionRequests).orderBy(gdprDeletionRequests.requestedAt);
  return status ? rows.filter((r) => r.status === status) : rows;
}
async function processDeletionRequest(requestId, processedBy) {
  const db = getDb();
  const rows = await db.select().from(gdprDeletionRequests).where(eq(gdprDeletionRequests.id, requestId));
  const req = rows[0];
  if (!req) return { ok: false, deletionLog: {}, error: "申請が見つかりません" };
  if (req.status !== "pending") return { ok: false, deletionLog: {}, error: "既に処理済みです" };
  const deletionLog = {};
  if (req.userId) {
    const entries = await db.select({ id: formEntries.id }).from(formEntries).where(eq(formEntries.submittedBy, req.userId));
    for (const entry of entries) {
      await db.update(formEntries).set({ submittedBy: null, dataJson: {} }).where(eq(formEntries.id, entry.id));
    }
    deletionLog.form_entries = entries.length;
    await db.update(users).set({ email: null, isActive: false }).where(eq(users.id, req.userId));
    deletionLog.users = 1;
  }
  await db.update(gdprDeletionRequests).set({
    status: "completed",
    processedAt: (/* @__PURE__ */ new Date()).toISOString(),
    processedBy,
    deletionLog
  }).where(eq(gdprDeletionRequests.id, requestId));
  return { ok: true, deletionLog };
}
async function rejectDeletionRequest(requestId, processedBy) {
  const db = getDb();
  await db.update(gdprDeletionRequests).set({ status: "rejected", processedAt: (/* @__PURE__ */ new Date()).toISOString(), processedBy }).where(eq(gdprDeletionRequests.id, requestId));
}
const load = async () => {
  const requests = await listDeletionRequests();
  return { requests };
};
const actions = {
  create: async ({ request }) => {
    const data = await request.formData();
    const email = data.get("email")?.trim();
    const reason = data.get("reason")?.trim();
    if (!email) throw error(400, "メールアドレスを入力してください");
    const result = await createDeletionRequest(email, reason);
    return { success: true, id: result?.id };
  },
  approve: async ({ request, locals }) => {
    const data = await request.formData();
    const id = parseInt(data.get("id"));
    const userId = locals.user?.id ?? "system";
    const result = await processDeletionRequest(id, userId);
    if (!result.ok) throw error(400, result.error ?? "処理失敗");
    return { success: true, deletionLog: result.deletionLog };
  },
  reject: async ({ request, locals }) => {
    const data = await request.formData();
    const id = parseInt(data.get("id"));
    const userId = locals.user?.id ?? "system";
    await rejectDeletionRequest(id, userId);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 71;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DMmS5wRj.js')).default;
const server_id = "src/routes/(admin)/compliance/gdpr-delete/+page.server.ts";
const imports = ["_app/immutable/nodes/71.9jrgSucw.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=71-BrycFn30.js.map

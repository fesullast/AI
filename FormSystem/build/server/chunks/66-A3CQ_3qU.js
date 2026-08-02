import { e as error, f as fail } from './index-4sqywP0I.js';
import { d as db, a as formEntries, f as formDefinitions } from './index-CiCsy5kU.js';
import { inArray, eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  const userId = locals.user?.id ?? "";
  const isAdmin = locals.user?.role === "admin";
  const rows = db.select({
    id: formEntries.id,
    formId: formEntries.formId,
    formTitle: formDefinitions.title,
    definitionJson: formDefinitions.definitionJson,
    dataJson: formEntries.dataJson,
    submittedAt: formEntries.submittedAt,
    status: formEntries.status
  }).from(formEntries).leftJoin(formDefinitions, eq(formEntries.formId, formDefinitions.id)).where(eq(formEntries.status, "pending_approval")).orderBy(formEntries.submittedAt).all();
  const now = Date.now();
  const entries = rows.map((row) => {
    const def = row.definitionJson;
    const deadlineHours = def?.approvalDeadlineHours;
    const proxyApprovers = def?.proxyApprovers ?? [];
    const isProxyApprover = proxyApprovers.includes(userId);
    const canApprove = isAdmin || isProxyApprover;
    let deadlineAt = null;
    let isOverdue = false;
    if (deadlineHours && row.submittedAt) {
      const deadlineMs = new Date(row.submittedAt).getTime() + deadlineHours * 60 * 60 * 1e3;
      deadlineAt = new Date(deadlineMs).toISOString();
      isOverdue = deadlineMs < now;
    }
    return { ...row, deadlineAt, isOverdue, canApprove };
  }).filter((e) => e.canApprove || isAdmin);
  return { entries };
};
const actions = {
  approve: async ({ request, locals }) => {
    const userId = locals.user?.id ?? "";
    const isAdmin = locals.user?.role === "admin";
    const data = await request.formData();
    const ids = data.getAll("ids").map(Number).filter((n) => n > 0);
    if (ids.length === 0) return fail(400, { error: "対象が選択されていません" });
    for (const id of ids) {
      const entry = db.select({ formId: formEntries.formId }).from(formEntries).where(eq(formEntries.id, id)).get();
      if (!entry) continue;
      const form = db.select({ definitionJson: formDefinitions.definitionJson }).from(formDefinitions).where(eq(formDefinitions.id, entry.formId)).get();
      const proxyApprovers = form?.definitionJson?.proxyApprovers ?? [];
      if (!isAdmin && !proxyApprovers.includes(userId)) {
        return fail(403, { error: "承認権限がありません" });
      }
    }
    const approverLabel = isAdmin ? "管理者" : "代理承認者";
    db.update(formEntries).set({ status: "approved", statusNote: `${approverLabel}が承認しました` }).where(inArray(formEntries.id, ids)).run();
    return { success: true };
  },
  reject: async ({ request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    const data = await request.formData();
    const ids = data.getAll("ids").map(Number).filter((n) => n > 0);
    const reason = String(data.get("reason") ?? "");
    if (ids.length === 0) return fail(400, { error: "対象が選択されていません" });
    db.update(formEntries).set({ status: "rejected", statusNote: reason || "管理者が却下しました" }).where(inArray(formEntries.id, ids)).run();
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 66;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BR84wk6c.js')).default;
const server_id = "src/routes/(admin)/approval/+page.server.ts";
const imports = ["_app/immutable/nodes/66.ulgX4xS-.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/66.C156Kzjh.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=66-A3CQ_3qU.js.map

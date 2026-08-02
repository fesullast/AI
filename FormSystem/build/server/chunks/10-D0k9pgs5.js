import { e as error, f as fail } from './index-4sqywP0I.js';
import { f as forwardEntry, s as setEntryTags, a as setEntryLocked, c as addEntryComment, g as getEntry, u as updateEntryStatus, d as getEntryComments } from './entry-BbdOH3B3.js';
import { d as db, a as formEntries } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { a as sendNotifications } from './notification-B9eGA6_R.js';
import { s as sortedFields } from './form2-bhg5kxdo.js';
import { w as writeAuditLog } from './audit-CDxWUyzR.js';
import './utils-BAX50FA_.js';
import 'nodemailer';
import './private-CPYbHR4b.js';
import 'node:crypto';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, locals }) => {
  const entry = await getEntry(Number(params.entryId));
  if (!entry) error(404, "入力データが見つかりません");
  if (entry.form.id !== Number(params.id)) error(404, "フォームが一致しません");
  const fields = sortedFields(entry.form.definitionJson);
  const comments = await getEntryComments(Number(params.entryId));
  return { entry, fields, comments, isAdmin: locals.user?.role === "admin" };
};
const actions = {
  updateStatus: async ({ params, request, locals }) => {
    const entry = await getEntry(Number(params.entryId));
    if (!entry) error(404, "入力データが見つかりません");
    const data = await request.formData();
    const status = data.get("status");
    const statusNote = String(data.get("statusNote") ?? "").trim() || void 0;
    const valid = ["new", "in_review", "approved", "rejected", "returned"];
    if (!valid.includes(status)) return fail(400, { error: "不正なステータスです" });
    await updateEntryStatus(entry.id, status, statusNote);
    if (status === "approved") {
      await writeAuditLog({ action: "entry.approve", userId: locals.user?.id, targetType: "entry", targetId: String(entry.id) });
    } else if (status === "rejected") {
      await writeAuditLog({ action: "entry.reject", userId: locals.user?.id, targetType: "entry", targetId: String(entry.id) });
    } else if (status === "returned") {
      await writeAuditLog({ action: "entry.return", userId: locals.user?.id, targetType: "entry", targetId: String(entry.id) });
    }
    if (status === "returned") {
      sendNotifications({
        formId: entry.formId,
        formTitle: entry.form.title,
        submittedAt: /* @__PURE__ */ new Date(),
        data: entry.dataJson
      }).catch((err) => {
        console.error("[Entry] 差し戻し通知送信エラー:", err);
      });
    }
    return { success: true, status };
  },
  /** コメント追加（#185）*/
  addComment: async ({ params, request, locals }) => {
    if (!locals.user) error(401, "認証が必要です");
    const data = await request.formData();
    const comment = String(data.get("comment") ?? "").trim();
    if (!comment) return fail(400, { error: "コメントを入力してください" });
    await addEntryComment(Number(params.entryId), locals.user.id, comment);
    return { success: true, action: "comment" };
  },
  /** エントリロック（#341）*/
  lockEntry: async ({ params, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    await setEntryLocked(Number(params.entryId), true);
    return { success: true, action: "lock" };
  },
  /** エントリアンロック（#341）*/
  unlockEntry: async ({ params, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    await setEntryLocked(Number(params.entryId), false);
    return { success: true, action: "unlock" };
  },
  /** タグ更新（#226）*/
  setTags: async ({ params, request }) => {
    const data = await request.formData();
    const raw = String(data.get("tags") ?? "");
    const tags = raw.split(",").map((t) => t.trim()).filter(Boolean);
    await setEntryTags(Number(params.entryId), tags);
    return { success: true, action: "tags" };
  },
  /** 回答転送（#186）*/
  forward: async ({ params, request, locals }) => {
    if (!locals.user) error(401, "認証が必要です");
    const data = await request.formData();
    const toEmail = String(data.get("toEmail") ?? "").trim();
    const note = String(data.get("note") ?? "").trim() || void 0;
    if (!toEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) {
      return fail(400, { error: "有効なメールアドレスを入力してください" });
    }
    await forwardEntry(Number(params.entryId), toEmail, note);
    return { success: true, action: "forward" };
  },
  /** スタートグル（#228）*/
  toggleStar: async ({ params, request }) => {
    const data = await request.formData();
    const starred = data.get("starred") === "1";
    db.update(formEntries).set({ isStarred: starred }).where(eq(formEntries.id, Number(params.entryId))).run();
    return { success: true, action: "toggleStar" };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 10;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CU5bkLg6.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/entries/[entryId]/+page.server.ts";
const imports = ["_app/immutable/nodes/10.DwQMw-Dy.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/dNukMSIc.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/10.CqCsc9hw.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=10-D0k9pgs5.js.map

import { f as fail, e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { b as bulkUpdateStatus, l as listEntries } from './entry-BbdOH3B3.js';
import { d as db, a as formEntries } from './index-CiCsy5kU.js';
import { eq, inArray } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'zod';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './notification-B9eGA6_R.js';
import 'node:crypto';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const PII_PATTERNS = /^(name|氏名|full_?name|first_?name|last_?name|email|mail|phone|tel|address|住所|生年月日|birthday|my_?number|マイナンバー)/i;
function maskValue(key, val) {
  if (typeof val !== "string" || !PII_PATTERNS.test(key)) return val;
  if (val.length <= 2) return "**";
  return val.slice(0, 1) + "*".repeat(Math.min(val.length - 2, 4)) + val.slice(-1);
}
const load = async ({ params, url }) => {
  const formId = Number(params.id);
  const form = await getForm(formId);
  if (!form) error(404, "フォームが見つかりません");
  const search = url.searchParams.get("q") ?? "";
  const sortKey = url.searchParams.get("sort") || "submittedAt";
  const sortOrder = url.searchParams.get("order") || "desc";
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const size = Math.min(100, Math.max(1, Number(url.searchParams.get("size") ?? 20)));
  const status = url.searchParams.get("status") ?? "";
  const dateFrom = url.searchParams.get("from") ?? "";
  const dateTo = url.searchParams.get("to") ?? "";
  const maskPii = url.searchParams.get("mask") !== "0";
  const fieldSort = url.searchParams.get("field") ?? "";
  const result = await listEntries({ formId, search, sortKey, sortOrder, page, size, status: status || void 0, dateFrom: dateFrom || void 0, dateTo: dateTo || void 0, fieldSort: fieldSort || void 0 });
  if (maskPii) {
    for (const item of result.items) {
      const masked = {};
      for (const [k, v] of Object.entries(item.data)) {
        masked[k] = maskValue(k, v);
      }
      item.data = masked;
    }
  }
  const maskedFields = form.definitionJson?.maskedFields ?? [];
  if (maskedFields.length > 0) {
    for (const item of result.items) {
      for (const fieldName of maskedFields) {
        const v = item.data[fieldName];
        if (v !== void 0 && v !== null && v !== "") {
          const s = String(v);
          item.data[fieldName] = s.length <= 1 ? "*" : s.slice(0, 1) + "*".repeat(Math.min(s.length - 1, 5));
        }
      }
    }
  }
  return {
    form,
    entries: result,
    query: { search, sortKey, sortOrder, page, size, status, dateFrom, dateTo, maskPii, fieldSort }
  };
};
const actions = {
  /** 複数エントリを一括削除 */
  bulkDelete: async ({ params, request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    const data = await request.formData();
    const ids = data.getAll("ids").map((v) => Number(v)).filter((n) => !isNaN(n) && n > 0);
    if (ids.length === 0) return fail(400, { error: "削除対象が選択されていません" });
    await db.delete(formEntries).where(inArray(formEntries.id, ids)).run();
    return { success: true, deleted: ids.length };
  },
  /** 複数エントリのステータスを一括更新（#190）*/
  bulkStatus: async ({ params, request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    const data = await request.formData();
    const ids = data.getAll("ids").map((v) => Number(v)).filter((n) => !isNaN(n) && n > 0);
    const newStatus = String(data.get("status") ?? "");
    if (ids.length === 0) return fail(400, { error: "対象が選択されていません" });
    if (!newStatus) return fail(400, { error: "ステータスが指定されていません" });
    await bulkUpdateStatus(ids, newStatus);
    return { success: true, updated: ids.length };
  },
  /** スター（お気に入り）トグル（#228）*/
  toggleStar: async ({ request }) => {
    const data = await request.formData();
    const entryId = Number(data.get("entryId"));
    const starred = data.get("starred") === "1";
    if (!entryId) return fail(400, { error: "不正なID" });
    await db.update(formEntries).set({ isStarred: starred }).where(eq(formEntries.id, entryId)).run();
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 9;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CErFkAyt.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/entries/+page.server.ts";
const imports = ["_app/immutable/nodes/9.UqN07gJ4.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/CAdEkwfD.js"];
const stylesheets = ["_app/immutable/assets/9.B41_AVpF.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=9-CJ6vKk6j.js.map

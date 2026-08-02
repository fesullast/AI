import { f as fail, r as redirect, e as error } from './index-4sqywP0I.js';
import { e as getForm, u as updateForm } from './form-DeWeT82d.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const DEFAULT_CHECKLIST_ITEMS = [
  { id: "title", label: "フォームタイトルが設定されている" },
  { id: "fields", label: "必要なフィールドがすべて追加されている" },
  { id: "required", label: "必須フィールドが正しく設定されている" },
  { id: "validation", label: "バリデーションが正しく動作している" },
  { id: "notification", label: "通知メールの設定が完了している" },
  { id: "preview", label: "プレビューで表示を確認した" },
  { id: "privacy", label: "個人情報の取り扱いについて確認した" }
];
const load = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  const checklist = def.prePublishChecklist ?? DEFAULT_CHECKLIST_ITEMS.map((item) => ({ ...item, checked: false }));
  return { form, checklist };
};
const actions = {
  save: async ({ params, request, locals }) => {
    const user = locals.user;
    if (!user) return fail(401, { error: "Unauthorized" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const data = await request.formData();
    const def = form.definitionJson;
    const items = def.prePublishChecklist ?? DEFAULT_CHECKLIST_ITEMS;
    def.prePublishChecklist = items.map((item) => ({
      id: item.id,
      label: item.label,
      checked: data.get(`check_${item.id}`) === "on"
    }));
    await updateForm(formId, { definition: def });
    return { success: true };
  },
  publish: async ({ params, locals }) => {
    const user = locals.user;
    if (!user || user.role !== "admin" && user.role !== "editor") {
      return fail(403, { error: "Forbidden" });
    }
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const def = form.definitionJson;
    const checklist = def.prePublishChecklist ?? DEFAULT_CHECKLIST_ITEMS.map((item) => ({ ...item, checked: false }));
    const allChecked = checklist.length > 0 && checklist.every((c) => c.checked);
    if (!allChecked) return fail(400, { error: "チェックリストの全項目を確認してから公開してください" });
    await updateForm(formId, { status: "published" });
    redirect(302, `/forms/${formId}`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 27;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-6-aJ-Y6T.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/pre-publish-checklist/+page.server.ts";
const imports = ["_app/immutable/nodes/27.BE2F64le.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/DFcdVM3U.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=27-DuAZVOuv.js.map

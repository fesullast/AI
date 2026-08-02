import { f as fail, e as error } from './index-4sqywP0I.js';
import { e as getForm, u as updateForm, l as listForms } from './form-DeWeT82d.js';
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

const load = async ({ params, locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin" && user.role !== "editor") error(403, "Forbidden");
  const formId = Number(params.id);
  const [form, allForms] = await Promise.all([
    getForm(formId),
    listForms()
  ]);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  const otherForms = (allForms ?? []).filter((f) => f.id !== formId);
  return {
    form,
    deprecated: def.deprecated ?? false,
    successorFormId: def.successorFormId ?? null,
    deprecatedMessage: def.deprecatedMessage ?? "",
    otherForms
  };
};
const actions = {
  deprecate: async ({ params, request, locals }) => {
    const user = locals.user;
    if (!user || user.role !== "admin" && user.role !== "editor") return fail(403, { error: "Forbidden" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const data = await request.formData();
    const successorId = Number(data.get("successorFormId") ?? 0) || null;
    const message = String(data.get("deprecatedMessage") ?? "").trim() || "このフォームは廃止されました。新しいフォームをご利用ください。";
    const def = form.definitionJson;
    def.deprecated = true;
    def.successorFormId = successorId;
    def.deprecatedMessage = message;
    def.previousStatus = form.status ?? "draft";
    await updateForm(formId, { definition: def, status: "draft" });
    return { success: true, action: "deprecated" };
  },
  restore: async ({ params, locals }) => {
    const user = locals.user;
    if (!user || user.role !== "admin" && user.role !== "editor") return fail(403, { error: "Forbidden" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const def = form.definitionJson;
    def.deprecated = false;
    delete def.successorFormId;
    delete def.deprecatedMessage;
    const restoredStatus = def.previousStatus === "published" || def.previousStatus === "draft" ? def.previousStatus : "published";
    delete def.previousStatus;
    await updateForm(formId, { definition: def, status: restoredStatus });
    return { success: true, action: "restored" };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 29;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BeGSzk7h.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/deprecate/+page.server.ts";
const imports = ["_app/immutable/nodes/29.Cw3iceui.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=29-kGVbtt4v.js.map

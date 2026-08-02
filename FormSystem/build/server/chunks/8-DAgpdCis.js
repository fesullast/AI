import { r as redirect, f as fail, e as error } from './index-4sqywP0I.js';
import { a as deleteForm, u as updateForm, v as validateDefinition, b as lintDefinition, e as getForm } from './form-DeWeT82d.js';
import { l as listRoles } from './role-BtHtxK6P.js';
import { l as listConversionSets } from './conversion-DmoJYjQJ.js';
import { l as listSqlQueries } from './sql-query-CKlCkTiR.js';
import { d as db, c as categories, f as formDefinitions } from './index-CiCsy5kU.js';
import { asc } from 'drizzle-orm';
import { w as writeAuditLog } from './audit-CDxWUyzR.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params }) => {
  const id = Number(params.id);
  const [form, cats, convSets, sqlQueriesRaw] = await Promise.all([
    getForm(id),
    db.select().from(categories).orderBy(asc(categories.sortOrder)).all(),
    listConversionSets(),
    listSqlQueries()
  ]);
  const availableRoles = listRoles();
  if (!form) error(404, "フォームが見つかりません");
  const otherForms = db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions).orderBy(asc(formDefinitions.title)).all().filter((f) => f.id !== id);
  const sqlQueries = sqlQueriesRaw.map((q) => ({ id: q.id, name: q.name, description: q.description }));
  return { form, categories: cats, otherForms, availableRoles, conversionSets: convSets, sqlQueries };
};
const actions = {
  /** 定義 JSON・タイトル・カテゴリを保存（下書きのまま）*/
  save: async ({ request, params, locals }) => {
    const id = Number(params.id);
    const data = await request.formData();
    const title = String(data.get("title") ?? "").trim();
    const categoryId = data.get("categoryId") ? Number(data.get("categoryId")) : null;
    const definitionRaw = data.get("definition");
    if (!title) return fail(400, { error: "フォーム名は必須です" });
    let definition;
    try {
      definition = validateDefinition(JSON.parse(String(definitionRaw)));
    } catch (e) {
      const msg = e instanceof Error ? e.message : "フォーム定義が不正です";
      return fail(400, { error: msg });
    }
    const publishStart = data.get("publishStart") ? String(data.get("publishStart")) : null;
    const publishEnd = data.get("publishEnd") ? String(data.get("publishEnd")) : null;
    const maxEntriesRaw = data.get("maxEntries");
    const maxEntries = maxEntriesRaw && String(maxEntriesRaw).trim() !== "" ? Number(maxEntriesRaw) : null;
    const duplicateCheck = data.get("duplicateCheck") || "none";
    const duplicateField = data.get("duplicateField") ? String(data.get("duplicateField")).trim() || null : null;
    const requireLogin = data.get("requireLogin") !== "false";
    const warnings = lintDefinition(definition);
    await updateForm(id, { title, categoryId, definition, publishStart, publishEnd, maxEntries, duplicateCheck, duplicateField, requireLogin });
    await writeAuditLog({ action: "form.update", userId: locals.user?.id, targetType: "form", targetId: String(id), detail: { title } });
    return { success: true, warnings: warnings.length > 0 ? warnings : void 0 };
  },
  /** 保存してプレビューへ遷移 */
  saveAndPreview: async ({ request, params }) => {
    const id = Number(params.id);
    const data = await request.formData();
    const title = String(data.get("title") ?? "").trim();
    const categoryId = data.get("categoryId") ? Number(data.get("categoryId")) : null;
    const definitionRaw = data.get("definition");
    if (!title) return fail(400, { error: "フォーム名は必須です" });
    let definition;
    try {
      definition = validateDefinition(JSON.parse(String(definitionRaw)));
    } catch (e) {
      const parsed = JSON.parse(String(definitionRaw ?? '{"fields":[]}'));
      if (parsed?.fields?.length === 0) {
        await updateForm(id, { title, categoryId, definition: parsed });
        redirect(302, `/forms/${id}/preview`);
      }
      const msg = e instanceof Error ? e.message : "フォーム定義が不正です";
      return fail(400, { error: msg });
    }
    await updateForm(id, { title, categoryId, definition });
    redirect(302, `/forms/${id}/preview`);
  },
  /** 保存して印刷ページへ遷移 */
  saveAndPrint: async ({ request, params }) => {
    const id = Number(params.id);
    const data = await request.formData();
    const title = String(data.get("title") ?? "").trim();
    const categoryId = data.get("categoryId") ? Number(data.get("categoryId")) : null;
    const definitionRaw = data.get("definition");
    if (!title) return fail(400, { error: "フォーム名は必須です" });
    let definition;
    try {
      definition = validateDefinition(JSON.parse(String(definitionRaw)));
    } catch (e) {
      const parsed = JSON.parse(String(definitionRaw ?? '{"fields":[]}'));
      if (parsed?.fields?.length === 0) {
        await updateForm(id, { title, categoryId, definition: parsed });
        redirect(302, `/forms/${id}/print`);
      }
      const msg = e instanceof Error ? e.message : "フォーム定義が不正です";
      return fail(400, { error: msg });
    }
    await updateForm(id, { title, categoryId, definition });
    redirect(302, `/forms/${id}/print`);
  },
  /** 公開状態を切り替える */
  publish: async ({ request, params }) => {
    const id = Number(params.id);
    const data = await request.formData();
    const status = data.get("status") === "published" ? "draft" : "published";
    await updateForm(id, { status });
    return { success: true, status };
  },
  delete: async ({ params, locals }) => {
    const id = Number(params.id);
    await writeAuditLog({ action: "form.delete", userId: locals.user?.id, targetType: "form", targetId: String(id) });
    await deleteForm(id);
    redirect(302, "/forms");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 8;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CwLqdA7t.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/8.C2iO_N0Z.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/CYkRceSp.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DRUDJCI0.js"];
const stylesheets = ["_app/immutable/assets/8.b4OIEP9f.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=8-DAgpdCis.js.map

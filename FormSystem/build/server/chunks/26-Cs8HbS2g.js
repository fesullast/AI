import { f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { e as error } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

const load = async ({ params, url }) => {
  const db = getDb();
  const formId = parseInt(params.id);
  if (isNaN(formId)) error(400, "無効なID");
  const form = await db.query.formDefinitions.findFirst({ where: eq(formDefinitions.id, formId) });
  if (!form) error(404, "フォームが見つかりません");
  const def = form.definitionJson;
  const fields = (def.fields ?? []).filter((f) => !["label", "image", "video", "url_button", "mail_button", "help_button", "section_header", "page_break"].includes(f.type));
  const baseUrl = url.origin;
  const endpoints = [
    {
      method: "GET",
      path: `/api/forms/${formId}`,
      description: "フォーム定義を取得",
      response: { id: formId, title: form.title, fields: fields.map((f) => ({ name: f.name, type: f.type, label: f.label, required: f.required ?? false })) }
    },
    {
      method: "POST",
      path: `/api/forms/${formId}/submit`,
      description: "回答を送信",
      body: Object.fromEntries(fields.map((f) => [f.name, f.type === "number" ? 0 : ""])),
      response: { success: true, entryId: 1 }
    },
    {
      method: "GET",
      path: `/api/forms/${formId}/entries`,
      description: "回答一覧を取得（管理者用・APIキー必要）",
      headers: { "X-API-Key": "<your-api-key>" },
      response: { entries: [], total: 0 }
    }
  ];
  return { form, fields, endpoints, baseUrl };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 26;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B6Y-wkCf.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/api-docs/+page.server.ts";
const imports = ["_app/immutable/nodes/26.CD9pWn72.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=26-Cs8HbS2g.js.map

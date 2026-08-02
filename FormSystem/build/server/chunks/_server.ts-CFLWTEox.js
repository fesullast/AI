import { e as error, j as json } from './index-4sqywP0I.js';
import { e as getForm, v as validateDefinition, u as updateForm } from './form-DeWeT82d.js';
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

const GET = async ({ params, locals }) => {
  if (!locals.user) error(401, "Unauthorized");
  const id = Number(params.id);
  const form = await getForm(id);
  if (!form) error(404, "フォームが見つかりません");
  const payload = {
    _export_version: 1,
    title: form.title,
    description: form.description,
    definition: form.definitionJson,
    exportedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const filename = `form_${id}_${form.title.replace(/[^\w　-鿿]/g, "_")}.json`;
  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`
    }
  });
};
const POST = async ({ params, locals, request }) => {
  if (!locals.user) error(401, "Unauthorized");
  const id = Number(params.id);
  const form = await getForm(id);
  if (!form) error(404, "フォームが見つかりません");
  let body;
  try {
    body = await request.json();
  } catch {
    error(400, "JSON の解析に失敗しました");
  }
  const rawDef = body._export_version ? body.definition : body;
  let definition;
  try {
    definition = validateDefinition(rawDef);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "フォーム定義が不正です";
    error(400, msg);
  }
  await updateForm(id, { definition });
  return json({ success: true, fieldCount: definition.fields.length });
};

export { GET, POST };
//# sourceMappingURL=_server.ts-CFLWTEox.js.map

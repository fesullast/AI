import { f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const POST = async ({ request }) => {
  const body = await request.json();
  const { formId, data } = body;
  if (!formId) {
    return new Response(JSON.stringify({ error: "formId required" }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
  const db = getDb();
  const form = await db.query.formDefinitions.findFirst({ where: eq(formDefinitions.id, formId) });
  if (!form) {
    return new Response(JSON.stringify({ error: "form not found" }), { status: 404, headers: { "Content-Type": "application/json" } });
  }
  const def = form.definitionJson;
  const errors = {};
  for (const field of def.fields ?? []) {
    if (field.required && !data[field.name]) {
      errors[field.name] = `${field.label}は必須です`;
    }
  }
  if (Object.keys(errors).length > 0) {
    return new Response(JSON.stringify({ sandbox: true, valid: false, errors }), {
      status: 422,
      headers: { "Content-Type": "application/json" }
    });
  }
  return new Response(JSON.stringify({
    sandbox: true,
    valid: true,
    message: "サンドボックスモード: データは保存されません",
    receivedFields: Object.keys(data).length
  }), {
    headers: { "Content-Type": "application/json" }
  });
};

export { POST };
//# sourceMappingURL=_server.ts-Cj8qrwqd.js.map

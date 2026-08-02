import { j as json } from './index-4sqywP0I.js';
import { e as getForm, a as deleteForm, u as updateForm } from './form-DeWeT82d.js';
import { v as verifyApiKey, h as hasScope } from './api-auth-C0Ngvogr.js';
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
import 'node:crypto';

function parseId(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}
const GET = async ({ request, params }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) return json({ error: "Unauthorized" }, { status: 401 });
  if (!hasScope(auth.scopes, "forms:read")) {
    return json({ error: "Forbidden: scope forms:read required" }, { status: 403 });
  }
  const id = parseId(params.id);
  if (id === null) return json({ error: "Invalid form id" }, { status: 400 });
  const form = await getForm(id);
  if (!form) return json({ error: "Form not found" }, { status: 404 });
  return json(form);
};
const PUT = async ({ request, params }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) return json({ error: "Unauthorized" }, { status: 401 });
  if (!hasScope(auth.scopes, "forms:write")) {
    return json({ error: "Forbidden: scope forms:write required" }, { status: 403 });
  }
  const id = parseId(params.id);
  if (id === null) return json({ error: "Invalid form id" }, { status: 400 });
  const form = await getForm(id);
  if (!form) return json({ error: "Form not found" }, { status: 404 });
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const { title, description, categoryId, definitionJson, status } = body;
  try {
    await updateForm(id, {
      title: title != null ? String(title) : void 0,
      description: description !== void 0 ? description != null ? String(description) : null : void 0,
      categoryId: categoryId !== void 0 ? categoryId != null ? Number(categoryId) : null : void 0,
      definition: definitionJson != null ? definitionJson : void 0,
      status: status != null ? status : void 0
    });
    return json({ id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update form";
    return json({ error: message }, { status: 400 });
  }
};
const DELETE = async ({ request, params }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) return json({ error: "Unauthorized" }, { status: 401 });
  if (!hasScope(auth.scopes, "forms:write")) {
    return json({ error: "Forbidden: scope forms:write required" }, { status: 403 });
  }
  const id = parseId(params.id);
  if (id === null) return json({ error: "Invalid form id" }, { status: 400 });
  const form = await getForm(id);
  if (!form) return json({ error: "Form not found" }, { status: 404 });
  await deleteForm(id);
  return json({ deleted: true });
};

export { DELETE, GET, PUT };
//# sourceMappingURL=_server.ts-dTuFr4fO.js.map

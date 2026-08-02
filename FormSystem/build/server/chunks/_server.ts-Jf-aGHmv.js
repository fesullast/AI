import { j as json } from './index-4sqywP0I.js';
import { l as listForms, c as createForm } from './form-DeWeT82d.js';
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

const GET = async ({ request }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) return json({ error: "Unauthorized" }, { status: 401 });
  if (!hasScope(auth.scopes, "forms:read")) {
    return json({ error: "Forbidden: scope forms:read required" }, { status: 403 });
  }
  const forms = await listForms();
  return json({ items: forms, total: forms.length });
};
const POST = async ({ request }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) return json({ error: "Unauthorized" }, { status: 401 });
  if (!hasScope(auth.scopes, "forms:write")) {
    return json({ error: "Forbidden: scope forms:write required" }, { status: 403 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const { title, description, categoryId, definitionJson, status } = body;
  if (typeof title !== "string" || !title.trim()) {
    return json({ error: "title is required" }, { status: 400 });
  }
  if (!auth.createdBy) {
    return json({ error: "This API key has no associated user and cannot create forms" }, { status: 403 });
  }
  try {
    const formId = await createForm({
      title: String(title).trim(),
      description: description != null ? String(description) : void 0,
      categoryId: categoryId != null ? Number(categoryId) : null,
      definition: definitionJson ?? { fields: [] },
      createdBy: auth.createdBy
    });
    return json({ id: formId }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create form";
    return json({ error: message }, { status: 400 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-Jf-aGHmv.js.map

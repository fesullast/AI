import { e as error, j as json } from './index-4sqywP0I.js';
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

const GET = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  return json({ formId, watchEmails: def.watchEmails ?? [] });
};
const POST = async ({ params, request, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const body = await request.json();
  if (!body.email || !["add", "remove"].includes(body.action)) {
    error(400, "email and action (add|remove) are required");
  }
  const def = form.definitionJson;
  let watchEmails = def.watchEmails ?? [];
  if (body.action === "add") {
    if (!watchEmails.includes(body.email)) watchEmails = [...watchEmails, body.email];
  } else {
    watchEmails = watchEmails.filter((e) => e !== body.email);
  }
  def.watchEmails = watchEmails;
  await updateForm(formId, { definition: def });
  return json({ ok: true, watchEmails });
};

export { GET, POST };
//# sourceMappingURL=_server.ts-Ce-YG9ql.js.map

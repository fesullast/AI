import { j as json } from './index-4sqywP0I.js';
import { l as listEntries } from './entry-BbdOH3B3.js';
import { e as getForm } from './form-DeWeT82d.js';
import { v as verifyApiKey, h as hasScope } from './api-auth-C0Ngvogr.js';
import './utils-BAX50FA_.js';
import 'drizzle-orm';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './notification-B9eGA6_R.js';
import 'node:crypto';
import 'zod';

const GET = async ({ request, params, url }) => {
  const auth = await verifyApiKey(request);
  if (!auth.valid) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasScope(auth.scopes, "entries:read")) {
    return json({ error: "Forbidden: scope entries:read required" }, { status: 403 });
  }
  const formId = Number(params.id);
  if (!Number.isInteger(formId) || formId <= 0) {
    return json({ error: "Invalid form id" }, { status: 400 });
  }
  const form = await getForm(formId);
  if (!form) {
    return json({ error: "Form not found" }, { status: 404 });
  }
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
  const size = Math.min(100, Math.max(1, Number(url.searchParams.get("size") ?? "20")));
  const search = url.searchParams.get("search") ?? void 0;
  const result = await listEntries({ formId, search, page, size });
  return json(result);
};

export { GET };
//# sourceMappingURL=_server.ts-CbHbKdt8.js.map

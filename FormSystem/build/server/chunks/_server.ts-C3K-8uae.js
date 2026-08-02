import { e as error, j as json } from './index-4sqywP0I.js';
import { f as getPublishedForm } from './form-DeWeT82d.js';
import { j as appendRepeatChildToDraft } from './entry-BbdOH3B3.js';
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
import 'nodemailer';
import './private-CPYbHR4b.js';
import './notification-B9eGA6_R.js';
import 'node:crypto';

const POST = async ({ params, request, locals, getClientAddress }) => {
  const formId = Number(params.id);
  const form = await getPublishedForm(formId);
  if (!form) error(404, "フォームが見つかりません");
  const body = await request.json().catch(() => null);
  const draftKey = String(body?.draftKey ?? "").trim();
  const groupKey = String(body?.groupKey ?? "").trim();
  const values = body?.values;
  if (!draftKey || !groupKey || !values || typeof values !== "object" || Array.isArray(values)) {
    error(400, "draftKey / groupKey / values は必須です");
  }
  const hasValue = Object.values(values).some((v) => v !== "" && v != null);
  if (!hasValue) error(400, "空のデータは保存できません");
  const res = await appendRepeatChildToDraft({
    formId,
    draftKey,
    groupKey,
    values,
    submittedBy: locals.user?.id ?? null,
    ipAddress: getClientAddress()
  });
  return json({ ok: true, ...res });
};

export { POST };
//# sourceMappingURL=_server.ts-C3K-8uae.js.map

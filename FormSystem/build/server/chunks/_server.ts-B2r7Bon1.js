import { e as error, j as json } from './index-4sqywP0I.js';
import { eq } from 'drizzle-orm';
import { p as private_env } from './private-CPYbHR4b.js';
import { d as db, w as scheduledExports } from './index-CiCsy5kU.js';
import { e as getForm } from './form-DeWeT82d.js';
import { l as listEntries } from './entry-BbdOH3B3.js';
import { g as generateCsv } from './csv-BUzvU_QM.js';
import { s as sortedFields } from './form2-bhg5kxdo.js';
import { s as sendMail } from './notification-B9eGA6_R.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'zod';
import 'nodemailer';
import 'node:crypto';

const POST = async ({ request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin" && user.role !== "system") {
    const authHeader = request.headers.get("Authorization") ?? "";
    const cronSecret = process.env.CRON_SECRET ?? "";
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      error(403, "Forbidden");
    }
  }
  if (!private_env.SMTP_HOST) {
    return json({
      ok: false,
      error: "SMTP_HOST が未設定のため定期エクスポートを送信できません",
      processed: 0,
      sent: 0
    });
  }
  const defs = await db.select().from(scheduledExports).where(eq(scheduledExports.isActive, true));
  let processed = 0;
  let sent = 0;
  let failed = 0;
  const results = [];
  for (const def of defs) {
    processed++;
    try {
      const form = await getForm(def.formId);
      if (!form) {
        failed++;
        results.push({ id: def.id, formId: def.formId, status: "error", detail: "フォームが見つかりません" });
        continue;
      }
      const recipients = (def.recipientEmails ?? []).filter(Boolean);
      if (recipients.length === 0) {
        results.push({ id: def.id, formId: def.formId, status: "skipped", detail: "宛先未設定" });
        continue;
      }
      const fields = sortedFields(form.definitionJson);
      const result = await listEntries({ formId: def.formId, size: 1e4 });
      const csv = generateCsv(fields, result.items);
      const subject = `[定期エクスポート] ${form.title}（${result.items.length}件）`;
      const body = `フォーム「${form.title}」の回答エクスポートです。
件数: ${result.items.length}件 / 生成時刻: ${(/* @__PURE__ */ new Date()).toLocaleString("ja-JP")}

※ メール添付が使用できないため、CSV 本文を以下に埋め込んでいます。
----- CSV START -----
${csv}
----- CSV END -----
`;
      await sendMail({ to: recipients, subject, text: body });
      await db.update(scheduledExports).set({ lastRunAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(scheduledExports.id, def.id));
      sent++;
      results.push({ id: def.id, formId: def.formId, status: "sent", detail: `${result.items.length}件` });
    } catch (e) {
      failed++;
      results.push({ id: def.id, formId: def.formId, status: "error", detail: String(e?.message ?? e).slice(0, 200) });
    }
  }
  return json({ ok: true, processed, sent, failed, results });
};

export { POST };
//# sourceMappingURL=_server.ts-B2r7Bon1.js.map

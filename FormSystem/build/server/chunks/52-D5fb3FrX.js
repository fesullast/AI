import { d as db, f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { eq, and, gte } from 'drizzle-orm';
import { s as sendMail } from './notification-B9eGA6_R.js';
import { p as private_env } from './private-CPYbHR4b.js';
import { f as fail } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'nodemailer';
import './utils-BAX50FA_.js';

async function sendScheduledFormReminder(config) {
  if (!private_env.SMTP_HOST) {
    throw new Error("[scheduled-send] SMTP未設定のため定期送付メールを送信できません");
  }
  const body = `${config.message}

フォームURL: ${config.formUrl}`;
  for (const email of config.recipientEmails) {
    console.log(`[scheduled-send] To: ${email} | Subject: ${config.subject}`);
    await sendMail({ to: [email], subject: config.subject, text: body });
  }
}
async function checkTrendAlerts(formId, windowHours = 1, thresholdMultiplier = 3) {
  const db2 = getDb();
  const now = /* @__PURE__ */ new Date();
  const windowStart = new Date(now.getTime() - windowHours * 60 * 60 * 1e3);
  const current = await db2.select().from(formEntries).where(
    and(eq(formEntries.formId, formId), gte(formEntries.submittedAt, windowStart.toISOString()))
  );
  const baselineStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3 - windowHours * 60 * 60 * 1e3);
  const baselineEnd = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  const baseline = await db2.select().from(formEntries).where(
    and(
      eq(formEntries.formId, formId),
      gte(formEntries.submittedAt, baselineStart.toISOString())
    )
  ).then((rows) => rows.filter((r) => r.submittedAt < baselineEnd.toISOString()));
  const currentCount = current.length;
  const baselineCount = baseline.length || 1;
  const ratio = currentCount / baselineCount;
  const isSpike = ratio >= thresholdMultiplier;
  const isDrop = baselineCount > 2 && currentCount === 0;
  const alert = isSpike || isDrop;
  let message = "";
  if (isDrop) {
    message = `回答が急減しています（現在: ${currentCount}件 / ベースライン: ${baselineCount}件）`;
  } else if (isSpike) {
    message = `回答数が通常の${ratio.toFixed(1)}倍に急増しています（現在: ${currentCount}件 / ベースライン: ${baselineCount}件）`;
  }
  return { alert, message, currentCount, baselineCount };
}
async function sendNonResponseReminder(formId, recipientEmails, formTitle, formUrl) {
  if (!private_env.SMTP_HOST) {
    throw new Error("[reminder] SMTP未設定のため未回答リマインダーを送信できません");
  }
  let sent = 0;
  for (const email of recipientEmails) {
    await sendMail({
      to: [email],
      subject: `【リマインダー】「${formTitle}」への回答をお願いします`,
      text: `以前ご案内した「${formTitle}」への回答がまだ完了していません。

${formUrl}`
    });
    sent++;
  }
  return { sent };
}
const load = async () => {
  const forms = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions);
  return { forms };
};
const actions = {
  sendScheduled: async ({ request }) => {
    const fd = await request.formData();
    const formId = Number(fd.get("formId"));
    const emails = String(fd.get("emails") ?? "").split(",").map((e) => e.trim()).filter(Boolean);
    const subject = String(fd.get("subject") ?? "フォームへの回答のお願い");
    const message = String(fd.get("message") ?? "");
    const formUrl = String(fd.get("formUrl") ?? "");
    if (!formId || !emails.length) return fail(400, { error: "必須項目が不足しています" });
    await sendScheduledFormReminder({ formUrl, recipientEmails: emails, subject, message });
    return { success: true, action: "scheduled" };
  },
  checkTrend: async ({ request }) => {
    const fd = await request.formData();
    const formId = Number(fd.get("formId"));
    const windowHours = Number(fd.get("windowHours") ?? 1);
    const threshold = Number(fd.get("threshold") ?? 3);
    if (!formId) return fail(400, { error: "フォームを選択してください" });
    const result = await checkTrendAlerts(formId, windowHours, threshold);
    return { success: true, trend: result };
  },
  sendReminder: async ({ request }) => {
    const fd = await request.formData();
    const formId = Number(fd.get("formId"));
    const emails = String(fd.get("emails") ?? "").split(",").map((e) => e.trim()).filter(Boolean);
    const formUrl = String(fd.get("formUrl") ?? "");
    if (!formId || !emails.length) return fail(400, { error: "必須項目が不足しています" });
    const forms = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions).where(eq(formDefinitions.id, formId));
    const formTitle = forms[0]?.title ?? `フォーム #${formId}`;
    const result = await sendNonResponseReminder(formId, emails, formTitle, formUrl);
    return { success: true, action: "reminder", sent: result.sent };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 52;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-C-wzrQXb.js')).default;
const server_id = "src/routes/(admin)/settings/automated-sending/+page.server.ts";
const imports = ["_app/immutable/nodes/52.iP0Bt6Zd.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/52.Ba0HWgdL.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=52-D5fb3FrX.js.map

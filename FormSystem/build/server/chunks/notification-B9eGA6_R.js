import nodemailer from 'nodemailer';
import { and, eq } from 'drizzle-orm';
import { p as private_env } from './private-CPYbHR4b.js';
import { d as db, p as notificationTemplates } from './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const TAG_PATTERN = /\{\{\s*([\w.]+)\s*\}\}/g;
function expandTemplate(template, ctx) {
  return template.replace(TAG_PATTERN, (match, key) => {
    switch (true) {
      case key === "form_title":
        return ctx.formTitle;
      case key === "submitted_at":
        return ctx.submittedAt;
      case key.startsWith("field."): {
        const fieldName = key.slice("field.".length);
        const value = ctx.data[fieldName];
        if (value === void 0 || value === null || value === "") return "";
        if (Array.isArray(value)) return value.join("、");
        return String(value);
      }
      default:
        return match;
    }
  });
}
function formatDateTime(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
const MAX_RETRIES = 3;
async function sendNotifications(params) {
  const { formId, formTitle, submittedAt, data, submitterRole } = params;
  const templates = await db.query.notificationTemplates.findMany({
    where: and(
      eq(notificationTemplates.formId, formId),
      eq(notificationTemplates.isEnabled, true)
    )
  });
  if (templates.length === 0) return;
  const ctx = {
    formTitle,
    submittedAt: formatDateTime(submittedAt),
    data
  };
  for (const tmpl of templates) {
    const notifyRoles = tmpl.notifyRoles;
    if (notifyRoles?.length && submitterRole && !notifyRoles.includes(submitterRole)) continue;
    const body = expandTemplate(tmpl.bodyTemplate, ctx);
    if (tmpl.channel === "email") {
      const subject = expandTemplate(tmpl.subjectTemplate ?? `【通知】${formTitle}`, ctx);
      await sendEmailWithRetry(subject, body, tmpl.extraJson);
    } else if (tmpl.channel === "slack") {
      await sendSlackWithRetry(body, tmpl.extraJson);
    } else if (tmpl.channel === "teams") {
      await sendTeamsWithRetry(body, tmpl.extraJson);
    }
  }
}
function createTransporter() {
  return nodemailer.createTransport({
    host: private_env.SMTP_HOST,
    port: Number(private_env.SMTP_PORT ?? 587),
    secure: Number(private_env.SMTP_PORT) === 465,
    auth: {
      user: private_env.SMTP_USER,
      pass: private_env.SMTP_PASS
    }
  });
}
async function sendEmailWithRetry(subject, body, extra) {
  if (!extra?.to?.length) {
    console.error("[Notification] メール extra_json が不正または未設定です");
    return;
  }
  const transporter = createTransporter();
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await transporter.sendMail({
        from: private_env.SMTP_FROM,
        to: extra.to.join(", "),
        cc: extra.cc?.join(", "),
        subject,
        text: body
      });
      return;
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        await sleep(1e3 * 2 ** (attempt - 1));
      } else {
        console.error(`[Notification] メール送信失敗 (${MAX_RETRIES}回試行済み):`, err);
      }
    }
  }
}
async function sendSlackWithRetry(body, extra) {
  if (!extra?.webhookUrl) {
    console.error("[Notification] Slack extra_json が不正または未設定です");
    return;
  }
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(extra.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: body })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      return;
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        await sleep(1e3 * 2 ** (attempt - 1));
      } else {
        console.error(`[Notification] Slack 送信失敗 (${MAX_RETRIES}回試行済み):`, err);
      }
    }
  }
}
async function sendTeamsWithRetry(body, extra) {
  if (!extra?.webhookUrl) {
    console.error("[Notification] Teams extra_json が不正または未設定です");
    return;
  }
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(extra.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: body })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      return;
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        await sleep(1e3 * 2 ** (attempt - 1));
      } else {
        console.error(`[Notification] Teams 送信失敗 (${MAX_RETRIES}回試行済み):`, err);
      }
    }
  }
}
async function testSend(params) {
  const { channel, body, extra } = params;
  try {
    if (channel === "email") {
      const emailExtra = extra;
      const transporter = createTransporter();
      await transporter.sendMail({
        from: private_env.SMTP_FROM,
        to: emailExtra.to.join(", "),
        subject: params.subject ?? "[テスト送信]",
        text: body
      });
    } else if (channel === "teams") {
      const teamsExtra = extra;
      const res = await fetch(teamsExtra.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `[テスト送信]
${body}` })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } else {
      const slackExtra = extra;
      const res = await fetch(slackExtra.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `[テスト送信]
${body}` })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "不明なエラー"
    };
  }
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function sendMail(params) {
  if (!private_env.SMTP_HOST || !params.to.length) return;
  const transporter = createTransporter();
  await transporter.sendMail({
    from: private_env.SMTP_FROM,
    to: params.to.join(", "),
    subject: params.subject,
    text: params.text
  }).catch((err) => console.error("[sendMail]", err));
}
async function sendEmailViaTemplate(params) {
  return sendMail({ to: params.to, subject: params.subject, text: params.body });
}
async function sendAutoReplyWithAttachments(params) {
  if (!private_env.SMTP_HOST || !params.to.length) {
    console.log("[auto-reply-attach] SMTP未設定またはto未指定");
    return;
  }
  const transporter = createTransporter();
  const nodemailerAttachments = [];
  for (const att of params.attachments) {
    if (att.source === "receipt_pdf") {
      const { generateReceiptHtml } = await import('./pdf-B-IPfrnE.js');
      const html = generateReceiptHtml({
        entryId: params.entryId ?? "entry",
        formTitle: params.formTitle ?? "フォーム",
        rows: params.receiptRows ?? [],
        submittedAt: (/* @__PURE__ */ new Date()).toLocaleString("ja-JP")
      });
      const base = (att.filename ?? `receipt_${params.entryId ?? "entry"}`).replace(/\.(pdf|html?)$/i, "");
      nodemailerAttachments.push({
        filename: `${base}.html`,
        content: html,
        contentType: "text/html; charset=utf-8"
      });
    } else {
      const value = params.fieldValues?.[att.source] ?? "";
      nodemailerAttachments.push({
        filename: att.filename ?? `${att.source}.txt`,
        content: value,
        contentType: "text/plain; charset=utf-8"
      });
    }
  }
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await transporter.sendMail({
        from: private_env.SMTP_FROM,
        to: params.to.join(", "),
        subject: params.subject,
        text: params.body,
        attachments: nodemailerAttachments.map((a) => ({ filename: a.filename, content: a.content, contentType: a.contentType }))
      });
      return;
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        await sleep(1e3 * 2 ** (attempt - 1));
      } else {
        console.error("[auto-reply-attach] 送信失敗:", err);
      }
    }
  }
}
const notification = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  sendAutoReplyWithAttachments,
  sendEmailViaTemplate,
  sendMail,
  sendNotifications,
  testSend
}, Symbol.toStringTag, { value: "Module" }));

export { sendNotifications as a, expandTemplate as e, formatDateTime as f, notification as n, sendMail as s, testSend as t };
//# sourceMappingURL=notification-B9eGA6_R.js.map

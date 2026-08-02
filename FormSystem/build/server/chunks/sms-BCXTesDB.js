import { s as systemSettings, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

async function getTwilioConfig() {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (sid && token && from) return { accountSid: sid, authToken: token, fromNumber: from };
  const db = getDb();
  const rows = await db.select().from(systemSettings).where(eq(systemSettings.key, "twilio_config"));
  if (rows.length > 0 && rows[0].value) {
    try {
      const cfg = JSON.parse(rows[0].value);
      return { accountSid: cfg.accountSid, authToken: cfg.authToken, fromNumber: cfg.fromNumber };
    } catch {
      return null;
    }
  }
  return null;
}
async function sendSms(to, message) {
  const config = await getTwilioConfig();
  if (!config) {
    return { ok: false, error: "Twilio設定が見つかりません。環境変数 TWILIO_ACCOUNT_SID/AUTH_TOKEN/FROM_NUMBER を設定してください。" };
  }
  const normalizedTo = to.replace(/[^0-9+]/g, "");
  const url = `https://api.twilio.com/2010-04-01/Accounts/${config.accountSid}/Messages.json`;
  const body = new URLSearchParams({ To: normalizedTo, From: config.fromNumber, Body: message });
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${config.accountSid}:${config.authToken}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: body.toString()
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return { ok: false, error: err.message ?? `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
async function sendFormSmsNotification(formDef, entryData, formTitle) {
  const cfg = formDef.smsNotification;
  if (!cfg?.enabled || !cfg.phoneField) return;
  const to = entryData[cfg.phoneField];
  if (!to) return;
  const template = cfg.messageTemplate ?? `フォーム「${formTitle}」への回答を受け付けました。`;
  const message = template.replace(/\{\{(\w+)\}\}/g, (_, key) => String(entryData[key] ?? ""));
  const result = await sendSms(to, message);
  if (!result.ok) {
    console.error("[SMS] 送信失敗:", result.error);
  }
}

export { sendFormSmsNotification, sendSms };
//# sourceMappingURL=sms-BCXTesDB.js.map

import { f as fail, e as error, r as redirect } from './index-4sqywP0I.js';
import { sql } from 'drizzle-orm';
import { existsSync, statSync } from 'node:fs';
import { createConnection } from 'node:net';
import { f as getPublishedForm } from './form-DeWeT82d.js';
import { e as updateDraft, h as saveDraft, i as saveEntry, D as DuplicateEntryError, g as getEntry } from './entry-BbdOH3B3.js';
import { c as canAccessCategory } from './role-BtHtxK6P.js';
import { s as sortedFields, i as isDisplayOnlyField, v as validateCharSets } from './form2-bhg5kxdo.js';
import { g as getConversionMappingsByNames } from './conversion-DmoJYjQJ.js';
import { f as fetchFormSourceRows } from './datagrid-source-VktOCbju.js';
import { d as db } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './notification-B9eGA6_R.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'node:crypto';

const load = async ({ params, locals, url, cookies, setHeaders, getClientAddress }) => {
  const form = await getPublishedForm(Number(params.formId));
  if (!form) error(404, "フォームが見つかりません");
  if (form.limitReached) error(403, "回答受付は終了しました（上限に達しました）");
  db.run(sql.raw(`UPDATE form_definitions SET view_count = view_count + 1 WHERE id = ${Number(params.formId)}`));
  const def = form.definitionJson;
  if (def.allowedRoles?.length > 0) {
    const userRole = locals.user?.role ?? "";
    if (!def.allowedRoles.includes(userRole)) {
      error(403, "このフォームへのアクセス権限がありません");
    }
  }
  if (def.ipAllowList?.length > 0) {
    const clientIp = getClientAddress();
    if (!isIpAllowed(clientIp, def.ipAllowList)) {
      error(403, "許可されていないIPアドレスからのアクセスです");
    }
  }
  if (def.passwordProtect) {
    const cookieKey = `form_pw_${params.formId}`;
    if (cookies.get(cookieKey) !== "ok") {
      throw redirect(302, `/form/${params.formId}/password`);
    }
  }
  if (form.categoryId != null) {
    const user = locals.user;
    const userId = user?.id ? String(user.id) : "";
    const userRole = user?.role ?? "input";
    if (!canAccessCategory(form.categoryId, userId, userRole)) {
      error(403, "このフォームへのアクセス権限がありません");
    }
  }
  const fields = sortedFields(form.definitionJson);
  const serverCondRequired = {};
  for (const field of fields) {
    const cr = field.condReq;
    if (!cr) continue;
    const mode = cr.mode ?? "field_eq";
    if (mode === "user_role") {
      const userRole = locals.user?.role ?? "";
      const op = cr.op ?? "eq";
      serverCondRequired[field.name] = op === "neq" ? userRole !== cr.role : userRole === cr.role;
    } else if (mode === "db_exists") {
      serverCondRequired[field.name] = await evalDbExists(cr, {});
    }
  }
  const dbGridData = {};
  for (const field of fields) {
    if (field.type !== "datagrid") continue;
    const dgf = field;
    if (dgf.formSource?.formId) {
      try {
        dbGridData[field.name] = JSON.stringify(
          fetchFormSourceRows(dgf.formSource, {}, { formId: form.id, fieldName: field.name })
        );
      } catch (e) {
        console.error(`DataGrid formSource fetch error [${field.name}]:`, e);
      }
      continue;
    }
    if (!dgf.dbSource?.table) continue;
    try {
      const rows = fetchDbSourceRows(dgf.dbSource, {});
      dbGridData[field.name] = JSON.stringify(rows);
    } catch (e) {
      console.error(`DataGrid dbSource fetch error [${field.name}]:`, e);
    }
  }
  const refNames = [...new Set(
    fields.flatMap((f) => f.resultMapRef ? [f.resultMapRef] : [])
  )];
  const conversionSets = getConversionMappingsByNames(refNames);
  let draftValues = null;
  let draftId = null;
  const draftParam = url.searchParams.get("draft");
  if (draftParam) {
    const draftEntry = await getEntry(Number(draftParam));
    if (draftEntry && draftEntry.formId === Number(params.formId) && draftEntry.isDraft) {
      draftValues = draftEntry.dataJson;
      draftId = draftEntry.id;
    }
  }
  const prefillValues = {};
  for (const [key, val] of url.searchParams) {
    if (key !== "draft") prefillValues[key] = val;
  }
  const cacheTtl = Number(def.cacheTtlSeconds ?? 0);
  if (cacheTtl > 0) {
    setHeaders({ "Cache-Control": `public, max-age=${cacheTtl}, s-maxage=${cacheTtl}` });
  }
  return {
    form,
    fields,
    serverCondRequired,
    dbGridData,
    conversionSets,
    user: locals.user ? { role: locals.user.role ?? "", username: locals.user.username ?? "" } : null,
    draftValues,
    draftId,
    prefillValues: Object.keys(prefillValues).length > 0 ? prefillValues : null
  };
};
const actions = {
  submit: async ({ request, params, locals, getClientAddress }) => {
    const formId = Number(params.formId);
    const form = await getPublishedForm(formId);
    if (!form) error(404, "フォームが見つかりません");
    if (form.limitReached) {
      return fail(403, { errors: { _form: "回答受付は終了しました（上限に達しました）" } });
    }
    const fields = sortedFields(form.definitionJson);
    const raw = await request.formData();
    const data = {};
    const errors = {};
    const rawValues = {};
    for (const field of fields) {
      if (field.type === "checkbox" || field.type === "listbox" && field.multiple) {
        rawValues[field.name] = raw.getAll(field.name).map(String);
      } else {
        rawValues[field.name] = String(raw.get(field.name) ?? "");
      }
    }
    for (const field of fields) {
      if (isDisplayOnlyField(field)) continue;
      const value = extractValue(raw, field);
      const condRequired = await evalCondRequired(field.condReq, rawValues, locals.user, field.name);
      const isRequired = field.required || condRequired;
      if (isRequired && isEmpty(value)) {
        const condErrMsg = condRequired ? field.condReq?.errorMessage : void 0;
        errors[field.name] = condErrMsg ?? field.errorMessage ?? `${field.label} は必須です`;
        continue;
      }
      if (!isEmpty(value) && value !== void 0) {
        const fieldError = validateField(field, value);
        if (fieldError) {
          errors[field.name] = field.errorMessage ?? fieldError;
          continue;
        }
        data[field.name] = value;
      }
    }
    const groups = form.definitionJson.validationGroups;
    if (groups?.length) {
      for (const g of groups) {
        const filled = g.fields.filter((name) => !isEmpty(rawValues[name]));
        const ok = g.operator === "and" ? filled.length === g.fields.length : filled.length > 0;
        if (!ok) {
          const msg = g.errorMessage ?? (g.operator === "or" ? `「${g.label ?? g.id}」のうちいずれか1つを入力してください` : `「${g.label ?? g.id}」のすべてを入力してください`);
          errors[g.fields[0] ?? "_form"] = msg;
        }
      }
    }
    if (Object.keys(errors).length > 0) {
      return fail(400, { errors, values: Object.fromEntries(raw) });
    }
    let entry;
    try {
      entry = await saveEntry({
        formId,
        data,
        submittedBy: locals.user?.id ?? null,
        ipAddress: getClientAddress(),
        submitterRole: locals.user?.role ?? void 0,
        // #49 保存ボタン方式の下書き親を確定するためのキー（無ければ通常INSERT）
        draftKey: raw.get("__draftKey") || null
      });
    } catch (e) {
      if (e instanceof DuplicateEntryError) {
        return fail(409, { errors: { _form: e.message }, values: Object.fromEntries(raw) });
      }
      throw e;
    }
    if (form.definitionJson.smsNotification?.enabled) {
      try {
        const { sendFormSmsNotification } = await import('./sms-BCXTesDB.js');
        await sendFormSmsNotification(form.definitionJson, data, form.title ?? "フォーム");
      } catch (err) {
        console.error("[sms-notify]", err);
      }
    }
    const autoAssignRules = form.definitionJson.autoAssign;
    if (autoAssignRules?.length) {
      try {
        const matchedRule = autoAssignRules.find((r) => String(data[r.field] ?? "") === r.value);
        if (matchedRule?.email) {
          const { sendNotifications } = await import('./notification-B9eGA6_R.js').then((n) => n.n);
          const nodemailer = await import('nodemailer');
          const { env } = await import('./private-CPYbHR4b.js').then((n) => n._);
          if (env.SMTP_HOST) {
            const transporter = nodemailer.createTransport({
              host: env.SMTP_HOST,
              port: Number(env.SMTP_PORT ?? 587),
              auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
            });
            await transporter.sendMail({
              from: env.SMTP_FROM,
              to: matchedRule.email,
              subject: `【担当者アサイン】${form.title} - 新規回答`,
              text: `「${form.title}」に新規回答（ID: ${entry.id}）が届きました。
担当者としてアサインされています: ${matchedRule.label ?? matchedRule.userId}`
            }).catch(() => {
            });
          }
        }
      } catch (err) {
        console.error("[auto-assign]", err);
      }
    }
    const attachFilesToEmail = form.definitionJson.attachFilesToEmail;
    if (attachFilesToEmail?.length) {
      try {
        const emailField = fields.find((f) => f.type === "email_input");
        const recipientEmail = emailField ? String(data[emailField.name] ?? "") : "";
        if (recipientEmail) {
          const fieldValues = {};
          const receiptRows = [];
          for (const f of fields) {
            if (isDisplayOnlyField(f) || data[f.name] === void 0) continue;
            const v = data[f.name];
            const str = Array.isArray(v) ? v.join(", ") : String(v ?? "");
            fieldValues[f.name] = str;
            receiptRows.push({ label: f.label ?? f.name, value: str });
          }
          const { sendAutoReplyWithAttachments } = await import('./notification-B9eGA6_R.js').then((n) => n.n);
          await sendAutoReplyWithAttachments({
            to: [recipientEmail],
            subject: `【受付完了】${form.title}`,
            body: `「${form.title}」への回答を受け付けました（受付番号: ${entry.id}）。`,
            attachments: attachFilesToEmail,
            entryId: entry.id,
            formTitle: form.title ?? void 0,
            receiptRows,
            fieldValues
          });
        }
      } catch (err) {
        console.error("[attach-email]", err);
      }
    }
    const zapierWebhookUrl = form.definitionJson.zapierWebhookUrl;
    if (zapierWebhookUrl) {
      try {
        const { sendToZapier } = await import('./zapier-DWuDW2PD.js');
        await sendToZapier(zapierWebhookUrl, {
          formId,
          formTitle: form.title,
          entryId: entry.id,
          submittedAt: (/* @__PURE__ */ new Date()).toISOString(),
          data
        });
      } catch (err) {
        console.error("[zapier]", err);
      }
    }
    const routingRules = form.definitionJson.routingRules;
    if (routingRules?.length) {
      try {
        const { routeEntryByRules } = await import('./zapier-DWuDW2PD.js');
        await routeEntryByRules(routingRules, data, { formId, entryId: entry.id, data });
      } catch (err) {
        console.error("[routing]", err);
      }
    }
    const def = form.definitionJson;
    if (def.quizMode) {
      try {
        const { scoreQuiz, sendQuizFeedbackEmail } = await import('./quiz-Cka7DngB.js');
        const quizResult = scoreQuiz(form.definitionJson, data);
        const emailField = fields.find((f) => f.type === "email_input" || f.isEmailField);
        const recipientEmail = emailField ? String(data[emailField.name] ?? "") : "";
        if (recipientEmail && quizResult.maxScore > 0) {
          await sendQuizFeedbackEmail(recipientEmail, form.title ?? "フォーム", quizResult);
        }
      } catch (err) {
        console.error("[quiz-feedback]", err);
      }
    }
    if (form.definitionJson.calendarEventOnSubmit) {
      try {
        const def182 = form.definitionJson;
        const titleField = def182.calendarEventTitleField;
        const dateField = def182.calendarEventDateField;
        const toEmail = def182.calendarEventEmail || form.definitionJson.notifyTo;
        const eventTitle = titleField && data[titleField] ? String(data[titleField]) : form.title ?? "フォーム回答";
        const eventDate = dateField && data[dateField] ? String(data[dateField]) : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        const dtStart = eventDate.replace(/-/g, "");
        const dtEnd = dtStart;
        const uid = `entry-${entry.id}@formsystem`;
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//FormSystem//JA",
          "BEGIN:VEVENT",
          `UID:${uid}`,
          `SUMMARY:${eventTitle}`,
          `DTSTART;VALUE=DATE:${dtStart}`,
          `DTEND;VALUE=DATE:${dtEnd}`,
          `DESCRIPTION:回答ID: ${entry.id} / フォーム: ${form.title}`,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");
        if (toEmail) {
          const { sendMail } = await import('./notification-B9eGA6_R.js').then((n) => n.n);
          const { env: env182 } = await import('./private-CPYbHR4b.js').then((n) => n._);
          if (env182.SMTP_HOST) {
            const nodemailer = (await import('nodemailer')).default;
            const transporter = nodemailer.createTransport({
              host: env182.SMTP_HOST,
              port: Number(env182.SMTP_PORT || 587),
              secure: false,
              auth: env182.SMTP_USER && env182.SMTP_PASS ? { user: env182.SMTP_USER, pass: env182.SMTP_PASS } : void 0
            });
            await transporter.sendMail({
              from: env182.SMTP_FROM || "noreply@example.com",
              to: toEmail,
              subject: `📅 カレンダー予定: ${eventTitle}`,
              text: `「${form.title}」の回答（ID: ${entry.id}）に基づきカレンダー予定を作成しました。`,
              attachments: [{ filename: "event.ics", content: ics, contentType: "text/calendar; charset=utf-8" }]
            }).catch((e) => console.error("[calendar-ics]", e));
          }
        }
      } catch (err) {
        console.error("[calendar-event]", err);
      }
    }
    const inventoryWebhook = form.definitionJson.inventoryWebhook;
    if (inventoryWebhook?.url) {
      try {
        const payload = { entryId: entry.id, formId, submittedAt: (/* @__PURE__ */ new Date()).toISOString() };
        if (inventoryWebhook.fieldMap) {
          for (const [formField, sysField] of Object.entries(inventoryWebhook.fieldMap)) {
            payload[sysField] = data[formField];
          }
        } else {
          Object.assign(payload, data);
        }
        await fetch(inventoryWebhook.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.error("[inventory-webhook]", err);
      }
    }
    const lmsIntegration = form.definitionJson.lmsIntegration;
    if (lmsIntegration?.url) {
      try {
        await fetch(lmsIntegration.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            platform: lmsIntegration.platform,
            courseId: lmsIntegration.courseId,
            entryId: entry.id,
            formId,
            submittedAt: (/* @__PURE__ */ new Date()).toISOString(),
            data
          })
        });
      } catch (err) {
        console.error("[lms-integration]", err);
      }
    }
    redirect(302, `/form/${formId}/complete?id=${entry.id}`);
  },
  saveDraft: async ({ request, params, locals, getClientAddress }) => {
    const formId = Number(params.formId);
    const form = await getPublishedForm(formId);
    if (!form) error(404, "フォームが見つかりません");
    const fields = sortedFields(form.definitionJson);
    const raw = await request.formData();
    const data = {};
    for (const field of fields) {
      if (isDisplayOnlyField(field)) continue;
      const value = extractValue(raw, field);
      if (value !== void 0 && !isEmpty(value)) {
        data[field.name] = value;
      }
    }
    const existingDraftId = Number(raw.get("_draftId") ?? 0) || null;
    let draftId;
    if (existingDraftId) {
      await updateDraft(existingDraftId, data);
      draftId = existingDraftId;
    } else {
      const entry = await saveDraft({
        formId,
        data,
        submittedBy: locals.user?.id ?? null,
        ipAddress: getClientAddress()
      });
      draftId = entry.id;
    }
    redirect(302, `/form/${formId}/draft?id=${draftId}`);
  },
  /** 自動下書き保存（#195）— JSON を返す（リダイレクトしない） */
  autoSaveDraft: async ({ request, params, locals, getClientAddress }) => {
    const formId = Number(params.formId);
    const form = await getPublishedForm(formId);
    if (!form) return fail(404, { error: "フォームが見つかりません" });
    const fields = sortedFields(form.definitionJson);
    const raw = await request.formData();
    const data = {};
    for (const field of fields) {
      if (isDisplayOnlyField(field)) continue;
      const value = extractValue(raw, field);
      if (value !== void 0 && !isEmpty(value)) data[field.name] = value;
    }
    const existingDraftId = Number(raw.get("_draftId") ?? 0) || null;
    let draftId;
    if (existingDraftId) {
      await updateDraft(existingDraftId, data);
      draftId = existingDraftId;
    } else {
      const entry = await saveDraft({
        formId,
        data,
        submittedBy: locals.user?.id ?? null,
        ipAddress: getClientAddress()
      });
      draftId = entry.id;
    }
    return { success: true, draftId };
  }
};
function ipToInt(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) return NaN;
  return (parts[0] << 24 | parts[1] << 16 | parts[2] << 8 | parts[3]) >>> 0;
}
function isIpAllowed(clientIp, allowList) {
  if (!allowList?.length) return true;
  const ip = clientIp.replace(/^::ffff:/i, "");
  const ipInt = ipToInt(ip);
  return allowList.some((entry) => {
    const e = (entry ?? "").trim();
    if (!e) return false;
    if (e.includes("/")) {
      const [base, bitsStr] = e.split("/");
      const bits = parseInt(bitsStr, 10);
      if (isNaN(bits) || bits < 0 || bits > 32) return false;
      const baseInt = ipToInt(base);
      if (isNaN(baseInt) || isNaN(ipInt)) return false;
      const mask = bits === 0 ? 0 : ~((1 << 32 - bits) - 1) >>> 0;
      return (ipInt & mask) === (baseInt & mask);
    }
    return e === ip || e === clientIp;
  });
}
async function evalCondRequired(cr, values, user, fieldName) {
  if (!cr) return false;
  const mode = cr.mode ?? "field_eq";
  switch (mode) {
    case "field_eq": {
      const c = cr;
      return String(values[c.field] ?? "") === c.eq;
    }
    case "expr": {
      try {
        const fn = new Function("values", `"use strict"; return !!(${cr.expr})`);
        return Boolean(fn(values));
      } catch {
        return false;
      }
    }
    case "user_role": {
      const userRole = user?.role ?? "";
      const c = cr;
      return c.op === "neq" ? userRole !== c.role : userRole === c.role;
    }
    case "db_exists": {
      return evalDbExists(cr, values);
    }
    case "file_exists": {
      const path = fieldName ? String(values[fieldName] ?? "") : "";
      return evalPathExists(path, "file");
    }
    case "folder_exists": {
      const path = fieldName ? String(values[fieldName] ?? "") : "";
      return evalPathExists(path, "folder");
    }
    case "server_ping": {
      const hostValue = fieldName ? String(values[fieldName] ?? "") : "";
      return evalServerPing(hostValue, cr);
    }
    case "mssql_exists": {
      return evalMssqlExists(cr, values);
    }
    case "field_not_empty": {
      const c = cr;
      const targetField = c.field || fieldName;
      if (!targetField) return false;
      const val = values[targetField];
      if (Array.isArray(val)) return val.length > 0;
      return String(val ?? "").trim() !== "";
    }
    case "and": {
      const conditions = cr.conditions ?? [];
      const results = await Promise.all(conditions.map((c) => evalCondRequired(c, values, user, fieldName)));
      return results.every(Boolean);
    }
    case "or": {
      const conditions = cr.conditions ?? [];
      const results = await Promise.all(conditions.map((c) => evalCondRequired(c, values, user, fieldName)));
      return results.some(Boolean);
    }
    default:
      return false;
  }
}
async function evalDbExists(cr, values) {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(cr.table)) return false;
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(cr.condColumn)) return false;
  const condVal = cr.condValue.replace(
    /\{(\w+)\}/g,
    (_, key) => String(values[key] ?? "")
  );
  try {
    const row = db.get(
      sql.raw(`SELECT 1 FROM "${cr.table}" WHERE "${cr.condColumn}" = '${condVal.replace(/'/g, "''")}' LIMIT 1`)
    );
    return row !== void 0 && row !== null;
  } catch {
    return false;
  }
}
function evalPathExists(path, kind) {
  if (!path.trim()) return false;
  const normalized = path.replace(/\\/g, "/");
  if (normalized.includes("../") || normalized.includes("/..") || normalized === "..") {
    return false;
  }
  try {
    if (!existsSync(path)) return false;
    const stat = statSync(path);
    return kind === "file" ? stat.isFile() : stat.isDirectory();
  } catch {
    return false;
  }
}
function evalServerPing(hostInput, cr) {
  return new Promise((resolve) => {
    if (!hostInput.trim()) {
      resolve(false);
      return;
    }
    let host = hostInput.trim();
    let port = cr.port ?? 80;
    const colonIdx = host.lastIndexOf(":");
    if (colonIdx > 0) {
      const portPart = host.slice(colonIdx + 1);
      const parsed = parseInt(portPart, 10);
      if (!isNaN(parsed) && parsed > 0 && parsed <= 65535) {
        port = parsed;
        host = host.slice(0, colonIdx);
      }
    }
    const timeout = cr.timeoutMs ?? 3e3;
    if (!/^[a-zA-Z0-9.\-]+$/.test(host)) {
      resolve(false);
      return;
    }
    const sock = createConnection({ host, port }, () => {
      sock.destroy();
      resolve(true);
    });
    sock.setTimeout(timeout);
    sock.on("timeout", () => {
      sock.destroy();
      resolve(false);
    });
    sock.on("error", () => {
      resolve(false);
    });
  });
}
async function evalMssqlExists(cr, values) {
  const connStr = cr.connStr;
  if (!connStr) return false;
  const query = cr.query.replace(
    /\{(\w+)\}/g,
    (_, key) => String(values[key] ?? "").replace(/'/g, "''")
  );
  try {
    const mssql = await import('mssql').catch(() => null);
    if (!mssql) return false;
    const pool = await mssql.connect(connStr);
    const result = await pool.request().query(query);
    await pool.close();
    return (result.recordset?.length ?? 0) > 0;
  } catch {
    return false;
  }
}
function fetchDbSourceRows(src, values) {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(src.table)) return [];
  let q = `SELECT * FROM "${src.table}"`;
  if (src.whereColumn && src.whereValue !== void 0) {
    if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(src.whereColumn)) return [];
    const val = src.whereValue.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
    q += ` WHERE "${src.whereColumn}" = '${val.replace(/'/g, "''")}'`;
  }
  if (src.orderBy && /^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/.test(src.orderBy)) {
    const dir = src.orderDir === "desc" ? "DESC" : "ASC";
    q += ` ORDER BY "${src.orderBy}" ${dir}`;
  }
  if (src.limit && src.limit > 0) {
    q += ` LIMIT ${Math.min(src.limit, 1e4)}`;
  }
  return db.all(sql.raw(q));
}
function extractValue(form, field) {
  if (field.type === "checkbox") return form.getAll(field.name).map(String);
  if (field.type === "listbox" && field.multiple) return form.getAll(field.name).map(String);
  if (field.type === "tree" && field.multiple) return form.getAll(field.name).map(String);
  if (field.type === "number") {
    const v2 = form.get(field.name);
    return v2 !== null && v2 !== "" ? Number(v2) : void 0;
  }
  const v = form.get(field.name);
  return v !== null ? String(v) : void 0;
}
function isEmpty(value) {
  if (value === void 0 || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return false;
}
function validateField(field, value) {
  if (field.type === "text" || field.type === "textarea") {
    const v = String(value);
    const val = field.validation;
    if (val?.minLength && v.length < val.minLength) return `${val.minLength}文字以上で入力してください`;
    if (val?.maxLength && v.length > val.maxLength) return `${val.maxLength}文字以内で入力してください`;
    if (val?.pattern && !new RegExp(val.pattern).test(v)) return `入力形式が正しくありません`;
    const charSets = field.charSets;
    if (charSets?.length) {
      const err = validateCharSets(v, charSets);
      if (err) return err;
    }
  }
  if (field.type === "number") {
    const n = Number(value);
    if (isNaN(n)) return "数値を入力してください";
    const val = field.validation;
    if (val?.min !== void 0 && n < val.min) return `${val.min} 以上を入力してください`;
    if (val?.max !== void 0 && n > val.max) return `${val.max} 以下を入力してください`;
  }
  if (field.type === "email_input" && field.allowedDomains?.length) {
    const emailStr = String(value);
    const domain = emailStr.split("@")[1]?.toLowerCase() ?? "";
    const allowed = field.allowedDomains;
    if (!allowed.some((d) => d.toLowerCase() === domain)) {
      return `許可されていないドメインです（許可: ${allowed.join(", ")}）`;
    }
  }
  return null;
}

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 87;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Ey6XUxOg.js')).default;
const server_id = "src/routes/(input)/form/[formId]/+page.server.ts";
const imports = ["_app/immutable/nodes/87.CLG2Xuj6.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Dhlb8atQ.js","_app/immutable/chunks/Dw47ToxS.js","_app/immutable/chunks/dNukMSIc.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DRUDJCI0.js"];
const stylesheets = ["_app/immutable/assets/DynamicForm.D3fwqNCo.css","_app/immutable/assets/87.BYfaFQFx.css","_app/immutable/assets/vendor-leaflet.CIGW-MKW.css","_app/immutable/assets/MapField.C12qw_wq.css","_app/immutable/assets/WeatherDisplay.D8F3DAo0.css","_app/immutable/assets/ChartField.BbC9MHzp.css","_app/immutable/assets/CountField.BmWcHrLe.css","_app/immutable/assets/ReactionField._wp_qgYI.css","_app/immutable/assets/EvaluationField.DVjz-_8m.css","_app/immutable/assets/VoiceControl.Brxk36-9.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=87-B8PPtBjl.js.map

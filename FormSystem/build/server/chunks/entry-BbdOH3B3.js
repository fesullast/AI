import { eq, sql, and, asc, desc, inArray } from 'drizzle-orm';
import nodemailer from 'nodemailer';
import { p as private_env } from './private-CPYbHR4b.js';
import { a as formEntries, d as db, n as formEntryChildren, o as entryComments, f as formDefinitions } from './index-CiCsy5kU.js';
import { f as formatDateTime, e as expandTemplate, a as sendNotifications } from './notification-B9eGA6_R.js';
import { randomBytes, createCipheriv } from 'node:crypto';

const ALGORITHM = "aes-256-gcm";
function getKey() {
  const keyHex = process.env.ENCRYPTION_KEY ?? "";
  if (keyHex.length < 64) {
    return randomBytes(32);
  }
  return Buffer.from(keyHex.slice(0, 64), "hex");
}
function encryptValue(plaintext) {
  const key = getKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}
function encryptEntryFields(data, encryptFields) {
  const result = { ...data };
  const encrypted = [];
  for (const field of encryptFields) {
    if (result[field] !== void 0 && result[field] !== null && result[field] !== "") {
      result[field] = "__enc__" + encryptValue(String(result[field]));
      encrypted.push(field);
    }
  }
  return { data: result, encryptedFields: encrypted };
}
async function fireWebhook(url, payload) {
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(1e4)
    });
  } catch (err) {
    console.error("[Entry] Webhook送信エラー:", err);
  }
}
class DuplicateEntryError extends Error {
  constructor(message = "既にこのフォームへの回答が存在します") {
    super(message);
    this.name = "DuplicateEntryError";
  }
}
class SubmissionLimitError extends Error {
  constructor(message = "送信回数の上限に達しました") {
    super(message);
    this.name = "SubmissionLimitError";
  }
}
class SecurityError extends Error {
  constructor(message = "不正な入力が検出されました") {
    super(message);
    this.name = "SecurityError";
  }
}
function detectSqlInjection(value) {
  const pattern = /(\bSELECT\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b|\bDROP\b|\bUNION\b|\bCREATE\b|\bALTER\b|\bTRUNCATE\b|'[ \t]*OR[ \t]*['0-9]|--[ \t]|\/\*|\*\/|;\s*(SELECT|INSERT|UPDATE|DELETE|DROP))/i;
  return pattern.test(value);
}
function detectXss(value) {
  const pattern = /<script[\s>]|javascript\s*:|onerror\s*=|onload\s*=|eval\s*\(|<iframe[\s>]|<object[\s>]|<embed[\s>]/i;
  return pattern.test(value);
}
async function saveEntry(params) {
  const { formId, data, submittedBy = null, ipAddress = null, submitterRole, idempotencyKey = null, draftKey = null } = params;
  const form = await db.query.formDefinitions.findFirst({
    where: and(
      eq(formDefinitions.id, formId),
      eq(formDefinitions.status, "published")
    ),
    columns: { id: true, title: true, definitionJson: true, duplicateCheck: true, duplicateField: true }
  });
  if (!form) {
    throw new Error(`フォーム ID=${formId} が見つかりません、または非公開です`);
  }
  const def = form.definitionJson;
  if (idempotencyKey) {
    const existing = db.select({ id: formEntries.id, submittedAt: formEntries.submittedAt }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.idempotencyKey, idempotencyKey), eq(formEntries.isDraft, false))).get();
    if (existing) {
      return { id: existing.id, submittedAt: existing.submittedAt };
    }
  }
  for (const value of Object.values(data)) {
    if (typeof value === "string" && detectSqlInjection(value)) {
      throw new SecurityError("SQLインジェクションの疑いがある入力が検出されました");
    }
  }
  for (const value of Object.values(data)) {
    if (typeof value === "string" && detectXss(value)) {
      throw new SecurityError("XSSの疑いがある入力が検出されました");
    }
  }
  const isAnonymousSubmission = !!def?.isAnonymous || !submittedBy;
  const dupMode = form.duplicateCheck ?? "none";
  if (dupMode !== "none") {
    let dupExists = false;
    if (dupMode === "user" && !isAnonymousSubmission && params.submittedBy) {
      const [r] = db.select({ n: sql`cast(count(*) as integer)` }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.submittedBy, params.submittedBy))).all();
      dupExists = r.n > 0;
    } else if (dupMode === "ip" && params.ipAddress) {
      const [r] = db.select({ n: sql`cast(count(*) as integer)` }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.ipAddress, params.ipAddress))).all();
      dupExists = r.n > 0;
    } else if (dupMode === "field" && form.duplicateField) {
      const targetValue = String(params.data[form.duplicateField] ?? "");
      if (targetValue) {
        const rows = db.select({ dataJson: formEntries.dataJson }).from(formEntries).where(eq(formEntries.formId, formId)).all();
        dupExists = rows.some((r) => {
          const v = r.dataJson?.[form.duplicateField];
          return String(v ?? "") === targetValue;
        });
      }
    }
    if (dupExists) throw new DuplicateEntryError();
  }
  const maxPerUser = def?.maxSubmissionsPerUser ?? 0;
  if (maxPerUser > 0 && !isAnonymousSubmission && submittedBy) {
    const [r] = db.select({ n: sql`cast(count(*) as integer)` }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.submittedBy, submittedBy))).all();
    if (r.n >= maxPerUser) throw new SubmissionLimitError("このフォームへの送信回数の上限に達しました（ユーザー制限）");
  }
  const maxPerIp = def?.maxSubmissionsPerIp ?? 0;
  if (maxPerIp > 0 && ipAddress) {
    const [r] = db.select({ n: sql`cast(count(*) as integer)` }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.ipAddress, ipAddress))).all();
    if (r.n >= maxPerIp) throw new SubmissionLimitError("このフォームへの送信回数の上限に達しました（IP制限）");
  }
  const effectiveSubmittedBy = def?.isAnonymous ? null : submittedBy;
  const initialStatus = def?.approvalRequired ? "pending_approval" : "new";
  const encryptFields = def?.encryptFields ?? [];
  let finalData = data;
  let encryptedFieldsList = [];
  if (encryptFields.length > 0) {
    const { data: enc, encryptedFields } = encryptEntryFields(data, encryptFields);
    finalData = enc;
    encryptedFieldsList = encryptedFields;
  }
  const childGroups = (def?.fields ?? []).filter(
    (f) => f?.type === "repeating_group" && f?.storage === "child_entry"
  );
  if (childGroups.length > 0) {
    finalData = { ...finalData };
    for (const g of childGroups) delete finalData[g.name];
  }
  const draftParent = draftKey ? db.select({ id: formEntries.id }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.idempotencyKey, draftKey), eq(formEntries.isDraft, true))).get() : void 0;
  let entry;
  if (draftParent) {
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    await db.update(formEntries).set({
      dataJson: finalData,
      submittedBy: effectiveSubmittedBy,
      ipAddress,
      status: initialStatus,
      isDraft: false,
      submittedAt: nowIso,
      encryptedFields: encryptedFieldsList.length > 0 ? JSON.stringify(encryptedFieldsList) : null
    }).where(eq(formEntries.id, draftParent.id));
    entry = { id: draftParent.id, submittedAt: nowIso };
  } else {
    [entry] = await db.insert(formEntries).values({
      formId,
      dataJson: finalData,
      submittedBy: effectiveSubmittedBy,
      ipAddress,
      status: initialStatus,
      encryptedFields: encryptedFieldsList.length > 0 ? JSON.stringify(encryptedFieldsList) : null,
      idempotencyKey: idempotencyKey ?? null
    }).returning({
      id: formEntries.id,
      submittedAt: formEntries.submittedAt
    });
  }
  for (const g of childGroups) {
    const raw = data[g.name];
    let rows = [];
    try {
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (Array.isArray(parsed)) rows = parsed.filter((r) => r && typeof r === "object");
    } catch {
      rows = [];
    }
    await db.delete(formEntryChildren).where(and(eq(formEntryChildren.parentEntryId, entry.id), eq(formEntryChildren.groupKey, g.name)));
    if (rows.length > 0) {
      await db.insert(formEntryChildren).values(
        rows.map((r, i) => ({
          parentEntryId: entry.id,
          formId,
          groupKey: g.name,
          rowIndex: i,
          valuesJson: r
        }))
      );
    }
  }
  const respondentEmail = def?.respondentEmail;
  if (respondentEmail?.enabled && respondentEmail?.emailField) {
    const toAddress = String(data[respondentEmail.emailField] ?? "").trim();
    if (toAddress) {
      const ctx = { formTitle: form.title, submittedAt: formatDateTime(/* @__PURE__ */ new Date()), data };
      const body = expandTemplate(respondentEmail.bodyTemplate ?? "", ctx);
      const subject = expandTemplate(respondentEmail.subject ?? `【受付完了】${form.title}`, ctx);
      const from = respondentEmail.from ?? private_env.SMTP_FROM;
      const transporter = nodemailer.createTransport({
        host: private_env.SMTP_HOST,
        port: Number(private_env.SMTP_PORT ?? 587),
        secure: Number(private_env.SMTP_PORT) === 465,
        auth: { user: private_env.SMTP_USER, pass: private_env.SMTP_PASS }
      });
      transporter.sendMail({ from, to: toAddress, subject, text: body }).catch((err) => {
        console.error("[Entry] 回答者メール送信エラー:", err);
      });
    }
  }
  const conditionalNotify = def?.conditionalNotify;
  let shouldNotify = true;
  if (conditionalNotify?.length) {
    shouldNotify = conditionalNotify.some((rule) => {
      const { field, op, value } = rule.condition;
      const actual = String(data[field] ?? "");
      if (op === "eq") return actual === value;
      if (op === "neq") return actual !== value;
      if (op === "contains") return actual.includes(value);
      return false;
    });
  }
  if (shouldNotify) {
    sendNotifications({
      formId,
      formTitle: form.title,
      submittedAt: /* @__PURE__ */ new Date(),
      data,
      submitterRole
    }).catch((err) => {
      console.error("[Entry] 通知送信中にエラーが発生しました:", err);
    });
  }
  const webhookUrl = form.definitionJson?.webhookUrl?.trim();
  if (webhookUrl) {
    fireWebhook(webhookUrl, {
      event: "form_submitted",
      formId,
      formTitle: form.title,
      entryId: entry.id,
      submittedAt: entry.submittedAt,
      data
    });
  }
  const crmWebhook = form.definitionJson?.crmWebhook;
  if (crmWebhook?.url?.trim()) {
    const crmPayload = { ...data };
    if (crmWebhook.fieldMap) {
      for (const [formKey, crmKey] of Object.entries(crmWebhook.fieldMap)) {
        if (data[formKey] !== void 0) crmPayload[crmKey] = data[formKey];
      }
    }
    fireWebhook(crmWebhook.url.trim(), {
      event: "crm_register",
      formId,
      entryId: entry.id,
      submittedAt: entry.submittedAt,
      fields: crmPayload
    });
  }
  return { id: entry.id, submittedAt: entry.submittedAt };
}
async function listEntries(params) {
  const {
    formId,
    search,
    sortKey = "submittedAt",
    sortOrder = "desc",
    page = 1,
    size = 20,
    includeDrafts = false,
    status,
    dateFrom,
    dateTo,
    fieldSort
  } = params;
  const limit = Math.min(Math.max(1, size), 100);
  const offset = (Math.max(1, page) - 1) * limit;
  const conditions = [eq(formEntries.formId, formId)];
  if (!includeDrafts) {
    conditions.push(eq(formEntries.isDraft, false));
  }
  if (search && search.trim()) {
    conditions.push(
      sql`cast(${formEntries.dataJson} as text) like ${"%" + search.trim() + "%"}`
    );
  }
  if (status && status.trim()) {
    conditions.push(eq(formEntries.status, status.trim()));
  }
  if (dateFrom) {
    conditions.push(sql`${formEntries.submittedAt} >= ${dateFrom}`);
  }
  if (dateTo) {
    conditions.push(sql`date(${formEntries.submittedAt}) <= ${dateTo}`);
  }
  const where = and(...conditions);
  const [{ total }] = await db.select({ total: sql`cast(count(*) as integer)` }).from(formEntries).where(where);
  const statusRows = await db.select({
    status: formEntries.status,
    cnt: sql`cast(count(*) as integer)`
  }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.isDraft, false))).groupBy(formEntries.status);
  const statusCounts = {};
  for (const r of statusRows) {
    statusCounts[r.status ?? "new"] = r.cnt;
  }
  let orderExpr;
  if (fieldSort && /^[a-zA-Z0-9_　-鿿]+$/.test(fieldSort)) {
    const jsonPath = `$.${fieldSort}`;
    orderExpr = sortOrder === "asc" ? asc(sql`json_extract(${formEntries.dataJson}, ${jsonPath})`) : desc(sql`json_extract(${formEntries.dataJson}, ${jsonPath})`);
  } else if (sortKey === "id") {
    orderExpr = sortOrder === "asc" ? asc(formEntries.id) : desc(formEntries.id);
  } else {
    orderExpr = sortOrder === "asc" ? asc(formEntries.submittedAt) : desc(formEntries.submittedAt);
  }
  const rows = await db.select({
    id: formEntries.id,
    submittedAt: formEntries.submittedAt,
    dataJson: formEntries.dataJson,
    status: formEntries.status,
    isDraft: formEntries.isDraft,
    tags: formEntries.tags
  }).from(formEntries).where(where).orderBy(orderExpr).limit(limit).offset(offset);
  return {
    total,
    page: Math.max(1, page),
    size: limit,
    statusCounts,
    items: rows.map((r) => ({
      id: r.id,
      submittedAt: r.submittedAt,
      data: r.dataJson,
      status: r.status ?? "new",
      isDraft: r.isDraft ?? false,
      tags: r.tags ? r.tags.split(",").map((t) => t.trim()).filter(Boolean) : []
    }))
  };
}
async function getEntry(id) {
  const entry = await db.query.formEntries.findFirst({
    where: eq(formEntries.id, id),
    with: {
      form: { columns: { id: true, title: true, definitionJson: true } },
      submittedByUser: { columns: { username: true } }
    }
  });
  if (!entry) return null;
  const children = await db.select().from(formEntryChildren).where(eq(formEntryChildren.parentEntryId, id)).orderBy(asc(formEntryChildren.groupKey), asc(formEntryChildren.rowIndex)).all();
  if (children.length > 0) {
    const grouped = {};
    for (const c of children) (grouped[c.groupKey] ??= []).push(c.valuesJson);
    entry.dataJson = { ...entry.dataJson, ...grouped };
  }
  return entry;
}
async function appendRepeatChildToDraft(params) {
  const { formId, draftKey, groupKey, values, submittedBy = null, ipAddress = null } = params;
  let draft = db.select({ id: formEntries.id }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.idempotencyKey, draftKey), eq(formEntries.isDraft, true))).get();
  if (!draft) {
    const [ins] = await db.insert(formEntries).values({ formId, dataJson: {}, submittedBy, ipAddress, isDraft: true, idempotencyKey: draftKey }).returning({ id: formEntries.id });
    draft = ins;
  }
  const [{ n }] = db.select({ n: sql`cast(count(*) as integer)` }).from(formEntryChildren).where(and(eq(formEntryChildren.parentEntryId, draft.id), eq(formEntryChildren.groupKey, groupKey))).all();
  const [child] = await db.insert(formEntryChildren).values({ parentEntryId: draft.id, formId, groupKey, rowIndex: n, valuesJson: values }).returning({ id: formEntryChildren.id });
  return { childId: child.id, parentEntryId: draft.id, rowIndex: n };
}
async function updateEntryStatus(id, status, statusNote) {
  await db.update(formEntries).set({ status, statusNote: statusNote ?? null }).where(eq(formEntries.id, id));
}
async function saveDraft(params) {
  const { formId, data, submittedBy = null, ipAddress = null } = params;
  const [entry] = await db.insert(formEntries).values({ formId, dataJson: data, submittedBy, ipAddress, isDraft: true }).returning({
    id: formEntries.id,
    submittedAt: formEntries.submittedAt
  });
  return { id: entry.id, submittedAt: entry.submittedAt };
}
async function updateDraft(id, data) {
  await db.update(formEntries).set({ dataJson: data }).where(eq(formEntries.id, id));
}
async function addEntryComment(entryId, userId, comment) {
  await db.insert(entryComments).values({ entryId, userId, comment });
}
async function getEntryComments(entryId) {
  return db.query.entryComments.findMany({
    where: eq(entryComments.entryId, entryId),
    with: { user: { columns: { username: true } } },
    orderBy: [asc(entryComments.createdAt)]
  });
}
async function bulkUpdateStatus(ids, status) {
  if (ids.length === 0) return;
  await db.update(formEntries).set({ status }).where(inArray(formEntries.id, ids));
}
async function setEntryTags(id, tags) {
  await db.update(formEntries).set({ tags: tags.join(",") }).where(eq(formEntries.id, id));
}
async function setEntryLocked(id, locked) {
  await db.update(formEntries).set({ isLocked: locked }).where(eq(formEntries.id, id));
}
async function forwardEntry(entryId, toEmail, note) {
  const entry = await db.query.formEntries.findFirst({
    where: eq(formEntries.id, entryId),
    with: { form: { columns: { title: true, definitionJson: true } } }
  });
  if (!entry) throw new Error("エントリが見つかりません");
  const { sendMail } = await import('./notification-B9eGA6_R.js').then((n) => n.n);
  const data = entry.dataJson ?? {};
  const rows = Object.entries(data).map(([k, v]) => `  ${k}: ${Array.isArray(v) ? v.join(", ") : String(v ?? "")}`).join("\n");
  const formTitle = entry.form?.title ?? "フォーム";
  const body = [
    `【転送】${formTitle} の回答（ID: ${entryId}）`,
    "",
    note ? `メモ: ${note}` : "",
    "",
    "回答内容:",
    rows
  ].filter((l) => l !== null).join("\n");
  await sendMail({ to: [toEmail], subject: `【転送】${formTitle} 回答 #${entryId}`, text: body });
}

export { DuplicateEntryError as D, setEntryLocked as a, bulkUpdateStatus as b, addEntryComment as c, getEntryComments as d, updateDraft as e, forwardEntry as f, getEntry as g, saveDraft as h, saveEntry as i, appendRepeatChildToDraft as j, listEntries as l, setEntryTags as s, updateEntryStatus as u };
//# sourceMappingURL=entry-BbdOH3B3.js.map

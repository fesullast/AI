import { f as fail } from './index-4sqywP0I.js';
import { l as listForms, e as getForm } from './form-DeWeT82d.js';
import { t as testSend } from './notification-B9eGA6_R.js';
import { l as listRoles } from './role-BtHtxK6P.js';
import { d as db, p as notificationTemplates } from './index-CiCsy5kU.js';
import { and, eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'zod';
import 'nodemailer';
import './private-CPYbHR4b.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ url }) => {
  const forms = await listForms();
  const selectedFormId = url.searchParams.get("formId") ? Number(url.searchParams.get("formId")) : forms[0]?.id ?? null;
  let emailTmpl = null, slackTmpl = null, lineTmpl = null, lineworksTmpl = null, teamsTmpl = null;
  let selectedFormDef = null;
  if (selectedFormId) {
    const [email, slack, line, lineworks, teams, formRow] = await Promise.all([
      db.query.notificationTemplates.findFirst({ where: and(eq(notificationTemplates.formId, selectedFormId), eq(notificationTemplates.channel, "email")) }),
      db.query.notificationTemplates.findFirst({ where: and(eq(notificationTemplates.formId, selectedFormId), eq(notificationTemplates.channel, "slack")) }),
      db.query.notificationTemplates.findFirst({ where: and(eq(notificationTemplates.formId, selectedFormId), eq(notificationTemplates.channel, "line")) }),
      db.query.notificationTemplates.findFirst({ where: and(eq(notificationTemplates.formId, selectedFormId), eq(notificationTemplates.channel, "lineworks")) }),
      db.query.notificationTemplates.findFirst({ where: and(eq(notificationTemplates.formId, selectedFormId), eq(notificationTemplates.channel, "teams")) }),
      getForm(selectedFormId)
    ]);
    emailTmpl = email ?? null;
    slackTmpl = slack ?? null;
    lineTmpl = line ?? null;
    lineworksTmpl = lineworks ?? null;
    teamsTmpl = teams ?? null;
    selectedFormDef = formRow?.definitionJson ?? null;
  }
  const fieldTagDefs = selectedFormDef ? selectedFormDef.fields.filter((f) => !["label", "image", "video", "form_link", "url_button", "mail_button", "help_button", "tab"].includes(f.type)).map((f) => ({ tag: `{{field.${f.name}}}`, name: f.name, label: f.label ?? f.name })) : [];
  const availableRoles = listRoles();
  return { forms, selectedFormId, emailTmpl, slackTmpl, lineTmpl, lineworksTmpl, teamsTmpl, selectedFormDef, fieldTagDefs, availableRoles };
};
async function upsertTemplate(formId, channel, data) {
  await db.insert(notificationTemplates).values({ formId, channel, bodyTemplate: data.bodyTemplate, subjectTemplate: data.subjectTemplate, isEnabled: data.isEnabled, extraJson: data.extraJson, notifyRoles: data.notifyRoles ?? null }).onConflictDoUpdate({
    target: [notificationTemplates.formId, notificationTemplates.channel],
    set: { bodyTemplate: data.bodyTemplate, subjectTemplate: data.subjectTemplate, isEnabled: data.isEnabled, extraJson: data.extraJson, notifyRoles: data.notifyRoles ?? null, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }
  });
}
const actions = {
  saveEmail: async ({ request }) => {
    const data = await request.formData();
    const formId = Number(data.get("formId"));
    const subjectTemplate = String(data.get("subjectTemplate") ?? "");
    const bodyTemplate = String(data.get("bodyTemplate") ?? "");
    const isEnabled = data.get("isEnabled") === "true";
    const toRaw = String(data.get("to") ?? "");
    const to = toRaw.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
    const cc = String(data.get("cc") ?? "").split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
    if (!formId) return fail(400, { error: "フォームを選択してください", _action: "saveEmail" });
    if (!bodyTemplate) return fail(400, { error: "本文テンプレートは必須", _action: "saveEmail" });
    if (isEnabled && !to.length) return fail(400, { error: "宛先メールアドレスを入力してください", _action: "saveEmail" });
    const notifyRoles = data.getAll("notifyRoles").map(String).filter(Boolean);
    const extra = { to, ...cc.length ? { cc } : {} };
    await upsertTemplate(formId, "email", { bodyTemplate, subjectTemplate, isEnabled, extraJson: extra, notifyRoles: notifyRoles.length ? notifyRoles : void 0 });
    return { success: true, _action: "saveEmail" };
  },
  saveSlack: async ({ request }) => {
    const data = await request.formData();
    const formId = Number(data.get("formId"));
    const bodyTemplate = String(data.get("bodyTemplate") ?? "");
    const isEnabled = data.get("isEnabled") === "true";
    const webhookUrl = String(data.get("webhookUrl") ?? "").trim();
    if (!formId) return fail(400, { error: "フォームを選択してください", _action: "saveSlack" });
    if (!bodyTemplate) return fail(400, { error: "本文テンプレートは必須", _action: "saveSlack" });
    if (isEnabled && !webhookUrl) return fail(400, { error: "Webhook URL を入力してください", _action: "saveSlack" });
    const notifyRoles = data.getAll("notifyRoles").map(String).filter(Boolean);
    const extra = { webhookUrl };
    await upsertTemplate(formId, "slack", { bodyTemplate, isEnabled, extraJson: extra, notifyRoles: notifyRoles.length ? notifyRoles : void 0 });
    return { success: true, _action: "saveSlack" };
  },
  saveLine: async ({ request }) => {
    const data = await request.formData();
    const formId = Number(data.get("formId"));
    const bodyTemplate = String(data.get("bodyTemplate") ?? "");
    const isEnabled = data.get("isEnabled") === "true";
    const channelAccessToken = String(data.get("channelAccessToken") ?? "").trim();
    const userId = String(data.get("userId") ?? "").trim() || void 0;
    const groupId = String(data.get("groupId") ?? "").trim() || void 0;
    if (!formId) return fail(400, { error: "フォームを選択してください", _action: "saveLine" });
    if (!bodyTemplate) return fail(400, { error: "本文テンプレートは必須", _action: "saveLine" });
    if (isEnabled && !channelAccessToken) return fail(400, { error: "チャネルアクセストークンを入力してください", _action: "saveLine" });
    const notifyRoles = data.getAll("notifyRoles").map(String).filter(Boolean);
    const extra = { channelAccessToken, userId, groupId };
    await upsertTemplate(formId, "line", { bodyTemplate, isEnabled, extraJson: extra, notifyRoles: notifyRoles.length ? notifyRoles : void 0 });
    return { success: true, _action: "saveLine" };
  },
  saveLineWorks: async ({ request }) => {
    const data = await request.formData();
    const formId = Number(data.get("formId"));
    const bodyTemplate = String(data.get("bodyTemplate") ?? "");
    const isEnabled = data.get("isEnabled") === "true";
    const botId = String(data.get("botId") ?? "").trim();
    const channelId = String(data.get("channelId") ?? "").trim();
    const accessToken = String(data.get("accessToken") ?? "").trim();
    if (!formId) return fail(400, { error: "フォームを選択してください", _action: "saveLineWorks" });
    if (!bodyTemplate) return fail(400, { error: "本文テンプレートは必須", _action: "saveLineWorks" });
    if (isEnabled && (!botId || !channelId || !accessToken)) return fail(400, { error: "Bot ID / チャンネルID / アクセストークンを入力してください", _action: "saveLineWorks" });
    const notifyRoles = data.getAll("notifyRoles").map(String).filter(Boolean);
    const extra = { botId, channelId, accessToken };
    await upsertTemplate(formId, "lineworks", { bodyTemplate, isEnabled, extraJson: extra, notifyRoles: notifyRoles.length ? notifyRoles : void 0 });
    return { success: true, _action: "saveLineWorks" };
  },
  testEmail: async ({ request }) => {
    const data = await request.formData();
    const body = String(data.get("bodyTemplate") ?? "");
    const subject = String(data.get("subjectTemplate") ?? "[テスト送信]");
    const toRaw = String(data.get("to") ?? "");
    const to = toRaw.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
    if (!to.length) return fail(400, { error: "宛先が未入力です" });
    const result = await testSend({ channel: "email", subject, body, extra: { to } });
    if (!result.ok) return fail(500, { error: result.message });
    return { success: true };
  },
  testSlack: async ({ request }) => {
    const data = await request.formData();
    const body = String(data.get("bodyTemplate") ?? "");
    const webhookUrl = String(data.get("webhookUrl") ?? "").trim();
    if (!webhookUrl) return fail(400, { error: "Webhook URL が未入力です" });
    const result = await testSend({ channel: "slack", body, extra: { webhookUrl } });
    if (!result.ok) return fail(500, { error: result.message });
    return { success: true };
  },
  saveTeams: async ({ request }) => {
    const data = await request.formData();
    const formId = Number(data.get("formId"));
    const bodyTemplate = String(data.get("bodyTemplate") ?? "");
    const isEnabled = data.get("isEnabled") === "true";
    const webhookUrl = String(data.get("webhookUrl") ?? "").trim();
    if (!formId) return fail(400, { error: "フォームを選択してください", _action: "saveTeams" });
    if (!bodyTemplate) return fail(400, { error: "本文テンプレートは必須", _action: "saveTeams" });
    if (isEnabled && !webhookUrl) return fail(400, { error: "Incoming Webhook URL を入力してください", _action: "saveTeams" });
    const notifyRoles = data.getAll("notifyRoles").map(String).filter(Boolean);
    const extra = { webhookUrl };
    await upsertTemplate(formId, "teams", { bodyTemplate, isEnabled, extraJson: extra, notifyRoles: notifyRoles.length ? notifyRoles : void 0 });
    return { success: true, _action: "saveTeams" };
  },
  testTeams: async ({ request }) => {
    const data = await request.formData();
    const body = String(data.get("bodyTemplate") ?? "");
    const webhookUrl = String(data.get("webhookUrl") ?? "").trim();
    if (!webhookUrl) return fail(400, { error: "Webhook URL が未入力です" });
    const result = await testSend({ channel: "teams", body, extra: { webhookUrl } });
    if (!result.ok) return fail(500, { error: result.message });
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 34;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BpwAn0D6.js')).default;
const server_id = "src/routes/(admin)/notifications/+page.server.ts";
const imports = ["_app/immutable/nodes/34.B3yXI9mO.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/34.J-6eZfOg.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=34-Cs1ciWuR.js.map

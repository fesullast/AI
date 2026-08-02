import { f as fail, e as error } from './index-4sqywP0I.js';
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

const load = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  return { form, reviewRequest: def.reviewRequest ?? null };
};
const actions = {
  request: async ({ params, request, locals }) => {
    const user = locals.user;
    if (!user) return fail(401, { error: "Unauthorized" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const data = await request.formData();
    const emails = String(data.get("reviewerEmails") ?? "").split(/[\n,;]/).map((e) => e.trim()).filter((e) => e.includes("@"));
    const message = String(data.get("message") ?? "");
    if (emails.length === 0) return fail(400, { error: "レビュー依頼先のメールアドレスを入力してください" });
    const def = form.definitionJson;
    def.reviewRequest = {
      reviewerEmails: emails,
      message,
      requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
      status: "pending",
      requestedBy: user.username ?? user.id ?? "unknown"
    };
    await updateForm(formId, { definition: def });
    try {
      const { env } = await import('./private-CPYbHR4b.js').then((n) => n._);
      if (env.SMTP_HOST) {
        const nodemailer = await import('nodemailer');
        const transporter = nodemailer.createTransport({
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT ?? 587),
          auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
        });
        for (const email of emails) {
          await transporter.sendMail({
            from: env.SMTP_FROM,
            to: email,
            subject: `【レビュー依頼】${form.title}`,
            text: `${form.title} のレビューが依頼されました。

${message ? `メッセージ: ${message}

` : ""}フォームURL: /forms/${formId}`
          }).catch(() => {
          });
        }
      }
    } catch {
    }
    return { success: true };
  },
  updateStatus: async ({ params, request, locals }) => {
    const user = locals.user;
    if (!user) return fail(401, { error: "Unauthorized" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "Not found" });
    const data = await request.formData();
    const status = String(data.get("status") ?? "");
    if (!["approved", "rejected", "pending"].includes(status)) return fail(400, { error: "Invalid status" });
    const def = form.definitionJson;
    if (def.reviewRequest) {
      def.reviewRequest.status = status;
      def.reviewRequest.reviewedAt = (/* @__PURE__ */ new Date()).toISOString();
      def.reviewRequest.reviewedBy = user.username ?? user.id ?? "unknown";
    }
    await updateForm(formId, { definition: def });
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 28;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Sa94X0VE.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/review-request/+page.server.ts";
const imports = ["_app/immutable/nodes/28.BcoFDHLP.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=28-Cm-JBCK8.js.map

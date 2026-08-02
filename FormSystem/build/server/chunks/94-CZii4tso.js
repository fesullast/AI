import { r as redirect, f as fail, e as error } from './index-4sqywP0I.js';
import { l as login } from './auth-ByehlG29.js';
import { f as getPublishedForm } from './form-DeWeT82d.js';
import { S as SESSION_COOKIE_NAME, g as getSessionCookieOptions } from './session-DCFvufmm.js';
import './utils-BAX50FA_.js';
import 'bcryptjs';
import 'node:crypto';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'zod';
import './private-CPYbHR4b.js';

const load = async ({ params, locals }) => {
  const formId = Number(params.formId);
  if (isNaN(formId)) error(404, "フォームが見つかりません");
  const form = await getPublishedForm(formId);
  if (!form) error(404, "フォームが見つかりません");
  if (locals.user) redirect(302, `/form/${formId}`);
  return {
    formId,
    formTitle: form.title,
    categoryName: form.categoryName ?? null,
    categoryColor: form.categoryColor ?? null
  };
};
const actions = {
  login: async ({ params, request, cookies }) => {
    const formId = Number(params.formId);
    const data = await request.formData();
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");
    if (!username || !password) {
      return fail(400, { error: "ユーザーIDとパスワードを入力してください" });
    }
    const result = await login(username, password);
    if (!result.ok) {
      return fail(401, { error: "ユーザーIDまたはパスワードが正しくありません" });
    }
    cookies.set(SESSION_COOKIE_NAME, result.sessionValue, getSessionCookieOptions());
    redirect(302, `/form/${formId}`);
  },
  logout: async ({ params, cookies }) => {
    cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
    redirect(302, `/form/${params.formId}/login`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 94;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-U98dILea.js')).default;
const server_id = "src/routes/form/[formId]/login/+page.server.ts";
const imports = ["_app/immutable/nodes/94.CAMSNvfU.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/94.B91VhLYb.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=94-CZii4tso.js.map

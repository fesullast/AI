import { f as fail, r as redirect } from './index-4sqywP0I.js';
import { f as getPublishedForm } from './form-DeWeT82d.js';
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

const load = async ({ params }) => {
  const form = await getPublishedForm(Number(params.formId));
  if (!form) throw redirect(302, "/");
  if (!form.definitionJson.passwordProtect) throw redirect(302, `/form/${params.formId}`);
  return { formTitle: form.title };
};
const actions = {
  default: async ({ request, params, cookies }) => {
    const data = await request.formData();
    const pw = String(data.get("password") ?? "");
    const form = await getPublishedForm(Number(params.formId));
    if (!form) return fail(404, { error: "フォームが見つかりません" });
    const correct = form.definitionJson.passwordProtect;
    if (pw !== correct) return fail(401, { error: "パスワードが正しくありません" });
    cookies.set(`form_pw_${params.formId}`, "ok", {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 3600
    });
    throw redirect(302, `/form/${params.formId}`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 90;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-AmMw0IF8.js')).default;
const server_id = "src/routes/(input)/form/[formId]/password/+page.server.ts";
const imports = ["_app/immutable/nodes/90.jb1yRruv.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js"];
const stylesheets = ["_app/immutable/assets/90.CEDM-Rlw.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=90-ZHF_OCES.js.map

import { f as fail, e as error } from './index-4sqywP0I.js';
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
  const form = await getPublishedForm(Number(params.formId)).catch(() => null);
  const def = form?.definitionJson ?? {};
  if (form && !def.comingSoon) {
    error(404, "このページは存在しません");
  }
  return {
    title: def.ogpTitle || form?.title || "フォーム近日公開",
    message: def.comingSoonMessage || "近日公開予定です。事前登録をお待ちしています。",
    ogpDescription: def.ogpDescription || "",
    webhookUrl: def.comingSoonWebhook || null
  };
};
const actions = {
  register: async ({ request, params }) => {
    const form = await getPublishedForm(Number(params.formId)).catch(() => null);
    if (!form) return fail(404, { error: "Not found" });
    const data = await request.formData();
    const email = String(data.get("email") ?? "").trim();
    if (!email || !email.includes("@")) return fail(400, { error: "メールアドレスを入力してください" });
    const def = form.definitionJson;
    if (def.comingSoonWebhook) {
      try {
        await fetch(def.comingSoonWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, formId: params.formId, registeredAt: (/* @__PURE__ */ new Date()).toISOString() })
        }).catch(() => {
        });
      } catch {
      }
    }
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 91;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CxvOFLA1.js')).default;
const server_id = "src/routes/(input)/form/[formId]/coming-soon/+page.server.ts";
const imports = ["_app/immutable/nodes/91.Bzr2-SaP.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/91.KJfYUeXU.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=91-Cz_eEYcp.js.map

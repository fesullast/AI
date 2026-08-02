import { f as formDefinitions, D as slaSettings, g as getDb } from './index-CiCsy5kU.js';
import { c as checkSlaViolations, u as upsertSlaSettings, g as getSlaDashboardData } from './sla-CHH3tMDj.js';
import { e as error } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';
import './notification-B9eGA6_R.js';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './utils-BAX50FA_.js';

const load = async () => {
  const db = getDb();
  const forms = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions);
  const slaFormIds = new Set(
    (await db.select({ formId: slaSettings.formId }).from(slaSettings)).map((r) => r.formId)
  );
  const targetForms = forms.filter((f) => slaFormIds.has(f.id));
  const dashboardItems = await Promise.all(
    targetForms.map(async (f) => {
      const slaData = await getSlaDashboardData(f.id);
      return { ...f, sla: slaData };
    })
  );
  const withSla = dashboardItems.filter((item) => item.sla !== null);
  return { forms, withSla };
};
const actions = {
  saveSla: async ({ request }) => {
    const data = await request.formData();
    const formId = parseInt(data.get("formId"));
    const responseMinutes = parseInt(data.get("responseMinutes") ?? "60");
    const escalationMinutes = data.get("escalationMinutes") ? parseInt(data.get("escalationMinutes")) : void 0;
    const emailsRaw = (data.get("alertEmails") ?? "").split(",").map((e) => e.trim()).filter(Boolean);
    if (isNaN(formId)) throw error(400, "フォームIDが不正です");
    await upsertSlaSettings(formId, {
      responseMinutes,
      escalationMinutes,
      alertEmails: emailsRaw
    });
    return { success: true };
  },
  checkViolations: async () => {
    const result = await checkSlaViolations();
    return { success: true, ...result };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 72;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CIB7GH1_.js')).default;
const server_id = "src/routes/(admin)/compliance/sla-dashboard/+page.server.ts";
const imports = ["_app/immutable/nodes/72.BbTkxlz1.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=72-BFpxXhZP.js.map

import { g as generateComplianceReport, a as getJisReport } from './compliance-report-CJHCBCis.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async ({ url }) => {
  const days = parseInt(url.searchParams.get("days") ?? "30");
  const report = await generateComplianceReport(days);
  const wcag = report.wcag;
  const jis = getJisReport();
  return { report, wcag, jis, days };
};
const actions = {
  export: async ({ request }) => {
    const data = await request.formData();
    const days = parseInt(data.get("days") ?? "30");
    const report = await generateComplianceReport(days);
    return {
      success: true,
      csv: `項目,値
生成日時,${report.generatedAt}
GDPR削除申請数,${report.gdpr.deletionRequests}
処理済み申請,${report.gdpr.processedRequests}
セキュリティイベント数,${report.security.securityAlerts}
監査ログ数,${report.security.totalAuditLogs}`
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 70;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CP7Pnwjv.js')).default;
const server_id = "src/routes/(admin)/compliance/audit-report/+page.server.ts";
const imports = ["_app/immutable/nodes/70.CoHzeA9a.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=70-0jUOwm5K.js.map

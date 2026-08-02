import { m as auditLogs, g as getDb } from './index-CiCsy5kU.js';
import { gte } from 'drizzle-orm';
import 'nodemailer';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

async function detectSecurityEvents(windowMinutes = 60) {
  const db = getDb();
  const since = new Date(Date.now() - windowMinutes * 60 * 1e3).toISOString();
  const recentLogs = await db.select().from(auditLogs).where(gte(auditLogs.createdAt, since));
  const alerts = [];
  const loginFails = recentLogs.filter((l) => l.action === "login_fail");
  const failByUser = {};
  for (const log of loginFails) {
    failByUser[log.userId ?? log.ipAddress ?? "unknown"] = (failByUser[log.userId ?? log.ipAddress ?? "unknown"] ?? 0) + 1;
  }
  for (const [id, count] of Object.entries(failByUser)) {
    if (count >= 10) {
      alerts.push({
        type: "brute_force",
        severity: count >= 20 ? "critical" : "high",
        message: `${windowMinutes}分以内に ${count} 回のログイン失敗を検知`,
        details: { userId: id, count },
        detectedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  }
  const securityViolations = recentLogs.filter((l) => l.action === "sql_injection_attempt" || l.action === "xss_attempt");
  if (securityViolations.length > 0) {
    alerts.push({
      type: securityViolations[0].action === "sql_injection_attempt" ? "suspicious_sql" : "suspicious_xss",
      severity: "high",
      message: `${securityViolations.length} 件の不審な入力試行を検知`,
      details: { count: securityViolations.length },
      detectedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  return alerts;
}
async function getSecurityEventSummary(days = 7) {
  const db = getDb();
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1e3).toISOString();
  const logs = await db.select().from(auditLogs).where(gte(auditLogs.createdAt, since));
  const securityLogs = logs.filter((l) => l.action?.startsWith("security_alert_"));
  const byType = {};
  for (const log of securityLogs) {
    const type = log.action?.replace("security_alert_", "") ?? "unknown";
    byType[type] = (byType[type] ?? 0) + 1;
  }
  return {
    total: securityLogs.length,
    byType,
    recentAlerts: securityLogs.slice(-10).reverse()
  };
}
const load = async () => {
  const [events, rawSummary] = await Promise.all([
    detectSecurityEvents(60),
    getSecurityEventSummary(30)
  ]);
  const summary = {
    total: rawSummary.total,
    high: Object.entries(rawSummary.byType).filter(([t]) => t.includes("brute") || t.includes("sql") || t.includes("xss")).reduce((s, [, c]) => s + c, 0),
    medium: Object.entries(rawSummary.byType).filter(([t]) => t.includes("mass") || t.includes("geo")).reduce((s, [, c]) => s + c, 0),
    low: rawSummary.total - Object.entries(rawSummary.byType).filter(([t]) => t.includes("brute") || t.includes("sql") || t.includes("xss") || t.includes("mass") || t.includes("geo")).reduce((s, [, c]) => s + c, 0),
    byType: rawSummary.byType
  };
  return { events, summary };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 76;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-ADq3EMzN.js')).default;
const server_id = "src/routes/(admin)/security-alerts/+page.server.ts";
const imports = ["_app/immutable/nodes/76.BV-AtYT_.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=76-Cb6s3WJx.js.map

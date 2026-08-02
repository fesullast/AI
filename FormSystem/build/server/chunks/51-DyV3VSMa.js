import { m as auditLogs, g as getDb } from './index-CiCsy5kU.js';
import { and, gte, like } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async () => {
  const db = getDb();
  const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  let metrics = [];
  try {
    const logs = await db.select({ detail: auditLogs.detail, createdAt: auditLogs.createdAt }).from(auditLogs).where(and(gte(auditLogs.createdAt, since7), like(auditLogs.action, "web_vitals_%")));
    const grouped = {};
    for (const log of logs) {
      let d = {};
      try {
        d = JSON.parse(log.detail ?? "{}");
      } catch {
      }
      ;
      if (d?.metric && typeof d?.value === "number") {
        if (!grouped[d.metric]) grouped[d.metric] = [];
        grouped[d.metric].push(d.value);
      }
    }
    for (const [metric, values] of Object.entries(grouped)) {
      const sorted = [...values].sort((a, b) => a - b);
      const avg = values.reduce((s, v) => s + v, 0) / values.length;
      const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? sorted[sorted.length - 1] ?? 0;
      metrics.push({ metric, avg: Math.round(avg), p95: Math.round(p95), count: values.length });
    }
  } catch {
  }
  const recommendations = [
    { metric: "LCP", label: "Largest Contentful Paint", threshold: 2500, unit: "ms" },
    { metric: "FID", label: "First Input Delay", threshold: 100, unit: "ms" },
    { metric: "CLS", label: "Cumulative Layout Shift", threshold: 0.1, unit: "" },
    { metric: "TTFB", label: "Time to First Byte", threshold: 800, unit: "ms" },
    { metric: "FCP", label: "First Contentful Paint", threshold: 1800, unit: "ms" }
  ];
  return { metrics, recommendations };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 51;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D6_6Irn8.js')).default;
const server_id = "src/routes/(admin)/settings/web-vitals/+page.server.ts";
const imports = ["_app/immutable/nodes/51.yO0lxqgn.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=51-DyV3VSMa.js.map

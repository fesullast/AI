import { e as error } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function toWeekLabel(dateStr) {
  const d = new Date(dateStr);
  const year = d.getFullYear();
  const jan1 = new Date(year, 0, 1);
  const week = Math.ceil(((d.getTime() - jan1.getTime()) / 864e5 + jan1.getDay() + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}
function toMonthLabel(dateStr) {
  return dateStr.slice(0, 7);
}
function toQuarterLabel(dateStr) {
  const d = new Date(dateStr);
  const q = Math.ceil((d.getMonth() + 1) / 3);
  return `${d.getFullYear()}-Q${q}`;
}
const load = async ({ params, url }) => {
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なID");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true, definitionJson: true }
  });
  if (!form) error(404, "フォームが見つかりません");
  const def = form.definitionJson;
  const allFields = def.fields ?? [];
  const groupableFields = allFields.filter((f) => ["select", "radio", "checkbox", "text", "prefecture"].includes(f.type)).map((f) => ({ name: f.name, label: f.label ?? f.name, type: f.type }));
  const metricFields = allFields.filter((f) => ["number", "slider", "spinner"].includes(f.type)).map((f) => ({ name: f.name, label: f.label ?? f.name }));
  const granularity = url.searchParams.get("g") ?? "month";
  const groupField = url.searchParams.get("field") ?? "";
  const metricField = url.searchParams.get("metric") ?? "";
  const entries = await db.select({
    id: formEntries.id,
    dataJson: formEntries.dataJson,
    submittedAt: formEntries.submittedAt,
    status: formEntries.status
  }).from(formEntries).where(eq(formEntries.formId, formId));
  const labelFn = granularity === "week" ? toWeekLabel : granularity === "quarter" ? toQuarterLabel : toMonthLabel;
  const labelOf = (e) => labelFn(e.submittedAt ?? "");
  const cohortMap = /* @__PURE__ */ new Map();
  for (const e of entries) {
    const lbl = labelOf(e);
    if (!cohortMap.has(lbl)) {
      cohortMap.set(lbl, { count: 0, approved: 0, rejected: 0, metricSum: 0, metricCount: 0, groupCounts: {} });
    }
    const c = cohortMap.get(lbl);
    c.count++;
    if (e.status === "approved") c.approved++;
    if (e.status === "rejected") c.rejected++;
    if (metricField) {
      const raw = e.dataJson[metricField];
      if (raw !== void 0 && raw !== null && raw !== "") {
        const v = Number(raw);
        if (!isNaN(v)) {
          c.metricSum += v;
          c.metricCount++;
        }
      }
    }
    if (groupField) {
      const gv = String(e.dataJson[groupField] ?? "（未入力）");
      c.groupCounts[gv] = (c.groupCounts[gv] ?? 0) + 1;
    }
  }
  const cohorts = [...cohortMap.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([label, c]) => ({
    label,
    count: c.count,
    approved: c.approved,
    rejected: c.rejected,
    approvalRate: c.count > 0 ? Math.round(c.approved / c.count * 100) : 0,
    metricAvg: c.metricCount > 0 ? Math.round(c.metricSum / c.metricCount * 100) / 100 : null,
    groupCounts: c.groupCounts
  }));
  const allGroupValues = groupField ? [...new Set(cohorts.flatMap((c) => Object.keys(c.groupCounts)))].sort() : [];
  return {
    form: { id: form.id, title: form.title },
    groupableFields,
    metricFields,
    granularity,
    groupField,
    metricField,
    cohorts,
    allGroupValues,
    totalEntries: entries.length
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 18;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Cn5UG7zL.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/cohort/+page.server.ts";
const imports = ["_app/immutable/nodes/18.BwrRxDKD.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js"];
const stylesheets = ["_app/immutable/assets/18.B3IEtUxx.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=18-CNpC9aSv.js.map

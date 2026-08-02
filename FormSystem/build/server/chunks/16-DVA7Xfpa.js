import { f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { e as error } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

function calcZScore(value, mean, std) {
  if (std === 0) return 0;
  return Math.abs((value - mean) / std);
}
function stats(values) {
  if (values.length === 0) return { mean: 0, std: 0 };
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return { mean, std: Math.sqrt(variance) };
}
function detectAnomalies(entries, numericFields) {
  const results = [];
  const fieldStats = {};
  for (const field of numericFields) {
    const values = entries.map((e) => parseFloat(String(e.dataJson[field] ?? ""))).filter((v) => !isNaN(v));
    fieldStats[field] = stats(values);
  }
  for (const entry of entries) {
    const anomalies = [];
    for (const field of numericFields) {
      const raw = entry.dataJson[field];
      const value = parseFloat(String(raw ?? ""));
      if (isNaN(value)) continue;
      const { mean, std } = fieldStats[field];
      const zScore = calcZScore(value, mean, std);
      if (zScore >= 3) {
        anomalies.push({
          field,
          value: raw,
          zScore: Math.round(zScore * 100) / 100,
          reason: `Z-スコア ${zScore.toFixed(2)} (平均: ${mean.toFixed(1)}, 標準偏差: ${std.toFixed(1)})`,
          severity: zScore >= 5 ? "high" : "medium"
        });
      }
    }
    for (const [key, val] of Object.entries(entry.dataJson)) {
      if (typeof val === "string" && val.length > 1e4) {
        anomalies.push({
          field: key,
          value: val.slice(0, 50) + "...",
          reason: `異常に長い入力 (${val.length}文字)`,
          severity: "low"
        });
      }
    }
    const overallScore = anomalies.reduce((sum, a) => sum + (a.severity === "high" ? 3 : a.severity === "medium" ? 2 : 1), 0);
    if (anomalies.length > 0) {
      results.push({ entryId: entry.id, anomalies, overallScore });
    }
  }
  return results.sort((a, b) => b.overallScore - a.overallScore);
}
function extractKeywords(texts, topN = 10) {
  const stopWords = /* @__PURE__ */ new Set([
    "の",
    "に",
    "は",
    "を",
    "た",
    "が",
    "で",
    "て",
    "と",
    "し",
    "れ",
    "さ",
    "ある",
    "いる",
    "も",
    "する",
    "から",
    "な",
    "こと",
    "とし",
    "でき",
    "その",
    "あっ",
    "よう",
    "また",
    "もの",
    "という",
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "is",
    "are"
  ]);
  const freq = {};
  for (const text of texts) {
    const words = text.toLowerCase().replace(/[^\w\sぁ-ゞァ-ヶー一-龯]/g, " ").split(/\s+/).filter((w) => w.length >= 2 && !stopWords.has(w));
    for (const word of words) {
      freq[word] = (freq[word] ?? 0) + 1;
    }
  }
  return Object.entries(freq).map(([keyword, count]) => ({ keyword, count })).sort((a, b) => b.count - a.count).slice(0, topN);
}
function analyzeTimeSeries(entries, groupBy = "day") {
  const buckets = {};
  for (const entry of entries) {
    const date = new Date(entry.submittedAt);
    let key;
    if (groupBy === "day") {
      key = date.toISOString().slice(0, 10);
    } else if (groupBy === "week") {
      const startOfWeek = new Date(date);
      startOfWeek.setDate(date.getDate() - date.getDay());
      key = startOfWeek.toISOString().slice(0, 10);
    } else {
      key = date.toISOString().slice(0, 7);
    }
    buckets[key] = (buckets[key] ?? 0) + 1;
  }
  return Object.entries(buckets).map(([period, count]) => ({ period, count })).sort((a, b) => a.period.localeCompare(b.period));
}
function analyzeFunnel(pageViews) {
  const maxPage = pageViews.reduce((m, v) => v.pageIndex > m ? v.pageIndex : m, 0);
  const result = [];
  for (let page = 0; page <= maxPage; page++) {
    const reached = new Set(pageViews.filter((v) => v.pageIndex >= page).map((v) => v.entryId)).size;
    const prev = page > 0 ? result[page - 1]?.reached ?? reached : reached;
    const dropRate = prev > 0 ? Math.round((prev - reached) / prev * 100) : 0;
    result.push({ page, reached, dropRate });
  }
  return result;
}
const load = async ({ params, url }) => {
  const db = getDb();
  const formId = parseInt(params.id);
  if (isNaN(formId)) error(400, "無効なID");
  const form = await db.query.formDefinitions.findFirst({ where: eq(formDefinitions.id, formId) });
  if (!form) error(404, "フォームが見つかりません");
  const def = form.definitionJson;
  const entries = await db.select().from(formEntries).where(eq(formEntries.formId, formId));
  const numericFields = (def.fields ?? []).filter((f) => ["number", "slider", "spinner"].includes(f.type)).map((f) => f.name);
  const textFields = (def.fields ?? []).filter((f) => ["text", "textarea"].includes(f.type)).map((f) => f.name);
  const tab = url.searchParams.get("tab") ?? "anomaly";
  const group = url.searchParams.get("group") ?? "day";
  let anomalies = [];
  let keywords = [];
  let timeSeries = [];
  let funnel = [];
  if (tab === "anomaly" && numericFields.length > 0) {
    const results = detectAnomalies(entries, numericFields);
    anomalies = results.flatMap((r) => r.anomalies.map((a) => ({ entryId: r.entryId, ...a })));
  } else if (tab === "keywords" && textFields.length > 0) {
    const texts = entries.flatMap((e) => textFields.map((f) => String(e.dataJson[f] ?? "")).filter(Boolean));
    keywords = extractKeywords(texts, 30);
  } else if (tab === "timeseries") {
    timeSeries = analyzeTimeSeries(entries, group);
  } else if (tab === "funnel") {
    funnel = analyzeFunnel([]);
  }
  return { form, numericFields, textFields, tab, group, anomalies, keywords, timeSeries, funnel };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 16;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CvBrkPVU.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/advanced/+page.server.ts";
const imports = ["_app/immutable/nodes/16.zYGFsjc5.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=16-DVA7Xfpa.js.map

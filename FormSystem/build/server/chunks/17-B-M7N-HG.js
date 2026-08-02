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

function euclidean(a, b) {
  return Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0));
}
function kmeans(points, k, maxIter = 50) {
  if (points.length === 0 || k <= 0) return { labels: [], centers: [] };
  k = Math.min(k, points.length);
  const dim = points[0].length;
  const step = Math.max(1, Math.floor(points.length / k));
  let centers = Array.from({ length: k }, (_, i) => [...points[i * step] ?? points[0]]);
  let labels = new Array(points.length).fill(0);
  for (let iter = 0; iter < maxIter; iter++) {
    let changed = false;
    for (let pi = 0; pi < points.length; pi++) {
      let best = 0;
      let bestDist = Infinity;
      for (let ci = 0; ci < k; ci++) {
        const d = euclidean(points[pi], centers[ci]);
        if (d < bestDist) {
          bestDist = d;
          best = ci;
        }
      }
      if (labels[pi] !== best) {
        labels[pi] = best;
        changed = true;
      }
    }
    if (!changed) break;
    const sums = Array.from({ length: k }, () => new Array(dim).fill(0));
    const counts = new Array(k).fill(0);
    for (let pi = 0; pi < points.length; pi++) {
      const c = labels[pi];
      counts[c]++;
      for (let d = 0; d < dim; d++) sums[c][d] += points[pi][d];
    }
    for (let ci = 0; ci < k; ci++) {
      if (counts[ci] > 0) centers[ci] = sums[ci].map((v) => v / counts[ci]);
    }
  }
  return { labels, centers };
}
function silhouetteScore(points, labels) {
  if (points.length < 2) return 0;
  const k = Math.max(...labels) + 1;
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const ci = labels[i];
    const sameCluster = points.filter((_, j) => j !== i && labels[j] === ci);
    const a = sameCluster.length > 0 ? sameCluster.reduce((s2, p) => s2 + euclidean(points[i], p), 0) / sameCluster.length : 0;
    let b = Infinity;
    for (let c = 0; c < k; c++) {
      if (c === ci) continue;
      const other = points.filter((_, j) => labels[j] === c);
      if (other.length === 0) continue;
      const mean = other.reduce((s2, p) => s2 + euclidean(points[i], p), 0) / other.length;
      if (mean < b) b = mean;
    }
    if (b === Infinity) b = 0;
    const s = Math.max(a, b) === 0 ? 0 : (b - a) / Math.max(a, b);
    total += s;
  }
  return total / points.length;
}
const MAX_CLUSTER_SAMPLE = 2e3;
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
  const numericFields = allFields.filter((f) => ["number", "slider", "spinner", "rating"].includes(f.type)).map((f) => ({ name: f.name, label: f.label ?? f.name }));
  const k = Math.min(Math.max(2, Number(url.searchParams.get("k") ?? 3)), 8);
  const selectedFields = url.searchParams.get("fields")?.split(",").filter(Boolean) ?? numericFields.slice(0, 3).map((f) => f.name);
  const entries = await db.select({
    id: formEntries.id,
    dataJson: formEntries.dataJson,
    submittedAt: formEntries.submittedAt
  }).from(formEntries).where(eq(formEntries.formId, formId));
  const validEntries = entries.filter((e) => {
    const d = e.dataJson;
    return selectedFields.every((f) => d[f] !== void 0 && d[f] !== "" && d[f] !== null);
  });
  const sampled = validEntries.length > MAX_CLUSTER_SAMPLE;
  const sampledEntries = sampled ? validEntries.slice(0, MAX_CLUSTER_SAMPLE) : validEntries;
  const points = sampledEntries.map((e) => {
    const d = e.dataJson;
    return selectedFields.map((f) => Number(d[f] ?? 0));
  });
  const normalized = points.length > 1 ? (() => {
    const mins = selectedFields.map((_, fi) => Math.min(...points.map((p) => p[fi])));
    const maxs = selectedFields.map((_, fi) => Math.max(...points.map((p) => p[fi])));
    return points.map(
      (p) => p.map((v, fi) => maxs[fi] - mins[fi] === 0 ? 0 : (v - mins[fi]) / (maxs[fi] - mins[fi]))
    );
  })() : points;
  let clusters = [];
  let centers = [];
  let silhouette = null;
  if (normalized.length >= k) {
    const result = kmeans(normalized, k);
    clusters = sampledEntries.map((e, i) => ({
      entryId: e.id,
      label: result.labels[i],
      values: Object.fromEntries(selectedFields.map((f, fi) => [f, points[i][fi]]))
    }));
    const countPerCluster = new Array(k).fill(0);
    clusters.forEach((c) => countPerCluster[c.label]++);
    centers = result.centers.map((center, ci) => {
      const clusterPoints = points.filter((_, pi) => result.labels[pi] === ci);
      return {
        label: ci,
        means: Object.fromEntries(
          selectedFields.map((f, fi) => {
            const mean = clusterPoints.length > 0 ? clusterPoints.reduce((s, p) => s + p[fi], 0) / clusterPoints.length : 0;
            return [f, Math.round(mean * 100) / 100];
          })
        ),
        count: countPerCluster[ci]
      };
    });
    if (!sampled && normalized.length >= 4) {
      silhouette = Math.round(silhouetteScore(normalized, result.labels) * 1e3) / 1e3;
    }
  }
  return {
    form: { id: form.id, title: form.title },
    numericFields,
    selectedFields,
    k,
    totalEntries: entries.length,
    usedEntries: sampledEntries.length,
    matchedEntries: validEntries.length,
    sampled,
    sampleLimit: MAX_CLUSTER_SAMPLE,
    clusters,
    centers,
    silhouette
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 17;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Ea6B_wg7.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/clustering/+page.server.ts";
const imports = ["_app/immutable/nodes/17.D_gQLvPY.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js"];
const stylesheets = ["_app/immutable/assets/17.rjR4g2h8.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=17-B-M7N-HG.js.map

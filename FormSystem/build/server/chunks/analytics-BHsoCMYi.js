import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { sql, eq, and, gte } from 'drizzle-orm';
import { i as isDisplayOnlyField } from './form2-bhg5kxdo.js';

async function getFieldStats(formId) {
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { definitionJson: true }
  });
  if (!form) return [];
  const entries = db.select({ dataJson: formEntries.dataJson }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.isDraft, false))).all();
  const def = form.definitionJson;
  const result = [];
  for (const field of def.fields) {
    if (isDisplayOnlyField(field)) continue;
    const stats = {
      fieldName: field.name,
      fieldLabel: field.label,
      fieldType: field.type,
      totalCount: 0
    };
    if (field.type === "select" || field.type === "radio" || field.type === "checkbox") {
      const dist = {};
      for (const entry of entries) {
        const data = entry.dataJson;
        const val = data[field.name];
        if (val === void 0 || val === null || val === "") continue;
        stats.totalCount++;
        if (Array.isArray(val)) {
          for (const v of val) {
            dist[String(v)] = (dist[String(v)] ?? 0) + 1;
          }
        } else {
          dist[String(val)] = (dist[String(val)] ?? 0) + 1;
        }
      }
      stats.distribution = dist;
    } else {
      for (const entry of entries) {
        const data = entry.dataJson;
        const val = data[field.name];
        if (val !== void 0 && val !== null && val !== "") stats.totalCount++;
      }
    }
    result.push(stats);
  }
  return result;
}
async function getFormStats(formId) {
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { viewCount: true }
  });
  const [{ total }] = db.select({ total: sql`cast(count(*) as integer)` }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.isDraft, false))).all();
  const thirtyDaysAgo = /* @__PURE__ */ new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const thirtyDaysAgoStr = thirtyDaysAgo.toISOString().slice(0, 10);
  const dailyRows = db.select({
    date: sql`date(${formEntries.submittedAt})`,
    count: sql`cast(count(*) as integer)`
  }).from(formEntries).where(
    and(
      eq(formEntries.formId, formId),
      eq(formEntries.isDraft, false),
      gte(formEntries.submittedAt, thirtyDaysAgoStr)
    )
  ).groupBy(sql`date(${formEntries.submittedAt})`).orderBy(sql`date(${formEntries.submittedAt})`).all();
  const statusRows = db.select({
    status: formEntries.status,
    count: sql`cast(count(*) as integer)`
  }).from(formEntries).where(and(eq(formEntries.formId, formId), eq(formEntries.isDraft, false))).groupBy(formEntries.status).all();
  const statusCounts = {};
  for (const r of statusRows) {
    statusCounts[r.status ?? "new"] = r.count;
  }
  const viewCount = form?.viewCount ?? 0;
  return {
    formId,
    viewCount,
    entryCount: total,
    responseRate: viewCount > 0 ? Math.round(total / viewCount * 100) : null,
    dailyCounts: dailyRows,
    statusCounts
  };
}
async function getGlobalStats() {
  const forms = db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    viewCount: formDefinitions.viewCount
  }).from(formDefinitions).all();
  const [{ totalEntries }] = db.select({ totalEntries: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.isDraft, false)).all();
  const totalViews = forms.reduce((s, f) => s + (f.viewCount ?? 0), 0);
  const entryCounts = db.select({
    formId: formEntries.formId,
    count: sql`cast(count(*) as integer)`
  }).from(formEntries).where(eq(formEntries.isDraft, false)).groupBy(formEntries.formId).all();
  const countMap = new Map(entryCounts.map((r) => [r.formId, r.count]));
  const topForms = forms.map((f) => ({ id: f.id, title: f.title, entryCount: countMap.get(f.id) ?? 0 })).sort((a, b) => b.entryCount - a.entryCount).slice(0, 5);
  const rates = forms.filter((f) => (f.viewCount ?? 0) > 0).map((f) => (countMap.get(f.id) ?? 0) / f.viewCount);
  const avgResponseRate = rates.length > 0 ? Math.round(rates.reduce((s, r) => s + r, 0) / rates.length * 100) : null;
  return {
    totalForms: forms.length,
    totalEntries,
    totalViews,
    avgResponseRate,
    topForms
  };
}

export { getFormStats as a, getFieldStats as b, getGlobalStats as g };
//# sourceMappingURL=analytics-BHsoCMYi.js.map

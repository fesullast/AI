import { f as formDefinitions, a as formEntries, u as users, m as auditLogs, g as getDb } from './index-CiCsy5kU.js';
import { sql, gte } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async () => {
  const db = getDb();
  const now = /* @__PURE__ */ new Date();
  const since30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  const since7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  const [totalForms, totalEntries, totalUsers] = await Promise.all([
    db.select({ c: sql`count(*)` }).from(formDefinitions),
    db.select({ c: sql`count(*)` }).from(formEntries),
    db.select({ c: sql`count(*)` }).from(users)
  ]);
  const entries30 = await db.select({ c: sql`count(*)` }).from(formEntries).where(gte(formEntries.submittedAt, since30));
  const entries7 = await db.select({ c: sql`count(*)` }).from(formEntries).where(gte(formEntries.submittedAt, since7));
  const topForms = await db.select({
    formId: formEntries.formId,
    count: sql`count(*)`
  }).from(formEntries).where(gte(formEntries.submittedAt, since30)).groupBy(formEntries.formId).orderBy(sql`count(*) desc`).limit(10);
  const formTitles = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions);
  const titleMap = Object.fromEntries(formTitles.map((f) => [f.id, f.title]));
  const topFormsWithTitle = topForms.map((r) => ({
    formId: r.formId,
    title: titleMap[r.formId] ?? `フォーム#${r.formId}`,
    count: r.count
  }));
  let auditCount = 0;
  try {
    const res = await db.select({ c: sql`count(*)` }).from(auditLogs).where(gte(auditLogs.createdAt, since30));
    auditCount = res[0]?.c ?? 0;
  } catch {
  }
  return {
    totalForms: totalForms[0]?.c ?? 0,
    totalEntries: totalEntries[0]?.c ?? 0,
    totalUsers: totalUsers[0]?.c ?? 0,
    entries30: entries30[0]?.c ?? 0,
    entries7: entries7[0]?.c ?? 0,
    auditCount,
    topForms: topFormsWithTitle
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 44;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D2tqU8Ee.js')).default;
const server_id = "src/routes/(admin)/settings/usage/+page.server.ts";
const imports = ["_app/immutable/nodes/44.B9wnCoJ2.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=44-cpHSKlQO.js.map

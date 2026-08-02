import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, a as formEntries, f as formDefinitions } from './index-CiCsy5kU.js';
import { sql, eq } from 'drizzle-orm';
import './index-4sqywP0I.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const CO2_PER_ENTRY_G = 0.3;
const CO2_PER_FORM_VIEW_G = 0.15;
const load = async ({ locals }) => {
  requireAdmin(locals);
  const [{ totalEntries }] = await db.select({ totalEntries: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.isDraft, false));
  const [{ totalForms }] = await db.select({ totalForms: sql`cast(count(*) as integer)` }).from(formDefinitions);
  const estimatedViewsPerForm = 50;
  const totalViews = totalForms * estimatedViewsPerForm;
  const co2Entries = totalEntries * CO2_PER_ENTRY_G;
  const co2Views = totalViews * CO2_PER_FORM_VIEW_G;
  const totalCo2G = co2Entries + co2Views;
  return {
    totalEntries,
    totalForms,
    totalViews,
    estimatedViewsPerForm,
    viewsEstimated: true,
    // ビュー数は推定（未計測）である旨を UI で明示するためのフラグ
    co2EntriesG: co2Entries,
    co2ViewsG: co2Views,
    totalCo2G,
    totalCo2Kg: totalCo2G / 1e3
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 75;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BoyFD0ss.js')).default;
const server_id = "src/routes/(admin)/compliance/co2-report/+page.server.ts";
const imports = ["_app/immutable/nodes/75.BIWzUx75.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js"];
const stylesheets = ["_app/immutable/assets/75.XUu-cL0t.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=75-Dh6jfPla.js.map

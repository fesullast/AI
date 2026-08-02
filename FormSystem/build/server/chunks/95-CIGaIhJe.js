import { f as formDefinitions, c as categories, g as getDb } from './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async ({ url }) => {
  const db = getDb();
  const cat = url.searchParams.get("cat") ?? "";
  const q = url.searchParams.get("q") ?? "";
  const allForms = await db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    description: formDefinitions.description,
    categoryId: formDefinitions.categoryId,
    status: formDefinitions.status
  }).from(formDefinitions);
  const allCats = await db.select().from(categories);
  const filtered = allForms.filter((f) => {
    if (f.status !== "published") return false;
    if (cat && String(f.categoryId) !== cat) return false;
    if (q) {
      const lower = q.toLowerCase();
      if (!f.title.toLowerCase().includes(lower) && !(f.description ?? "").toLowerCase().includes(lower)) return false;
    }
    return true;
  });
  return { forms: filtered, categories: allCats, cat, q };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 95;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-T4BTSDzP.js')).default;
const server_id = "src/routes/catalog/+page.server.ts";
const imports = ["_app/immutable/nodes/95.BXGjebpy.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=95-CIGaIhJe.js.map

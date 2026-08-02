import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, x as cspViolations } from './index-CiCsy5kU.js';
import { sql, desc } from 'drizzle-orm';
import './index-4sqywP0I.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, url }) => {
  requireAdmin(locals);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const size = 50;
  const offset = (page - 1) * size;
  const [{ total }] = await db.select({ total: sql`cast(count(*) as integer)` }).from(cspViolations);
  const rows = await db.select().from(cspViolations).orderBy(desc(cspViolations.reportedAt)).limit(size).offset(offset);
  return { rows, total, page, size };
};
const actions = {
  clear: async ({ locals }) => {
    requireAdmin(locals);
    await db.delete(cspViolations);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 56;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CKacqM_D.js')).default;
const server_id = "src/routes/(admin)/settings/csp-violations/+page.server.ts";
const imports = ["_app/immutable/nodes/56.DEAFM2-n.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/56.k_rS3zAv.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=56-Cml_UY7K.js.map

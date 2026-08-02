import './utils-BAX50FA_.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, f as formDefinitions, a as formEntries, u as users } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, params }) => {
  requireAdmin(locals);
  const [{ totalForms }] = await db.select({ totalForms: sql`cast(count(*) as integer)` }).from(formDefinitions);
  const [{ totalEntries }] = await db.select({ totalEntries: sql`cast(count(*) as integer)` }).from(formEntries);
  const [{ totalUsers }] = await db.select({ totalUsers: sql`cast(count(*) as integer)` }).from(users);
  const [{ recentEntries }] = await db.select({ recentEntries: sql`cast(count(*) as integer)` }).from(formEntries).where(sql`submitted_at >= datetime('now', '-7 days')`);
  const avgEntriesPerForm = totalForms > 0 ? Math.round(totalEntries / totalForms) : 0;
  return {
    workspaceId: params.id,
    totalForms,
    totalEntries,
    totalUsers,
    recentEntries,
    avgEntriesPerForm
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 78;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-ZrsxBytm.js')).default;
const server_id = "src/routes/(admin)/workspaces/[id]/reports/+page.server.ts";
const imports = ["_app/immutable/nodes/78.CmgeeyAF.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js"];
const stylesheets = ["_app/immutable/assets/78.DSvlAVWu.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=78-CMZ_xGnI.js.map

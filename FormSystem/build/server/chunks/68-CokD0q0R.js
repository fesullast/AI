import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, A as ppConsentLogs } from './index-CiCsy5kU.js';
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
  const [{ total }] = await db.select({ total: sql`cast(count(*) as integer)` }).from(ppConsentLogs);
  const logs = await db.select().from(ppConsentLogs).orderBy(desc(ppConsentLogs.agreedAt)).limit(size).offset(offset);
  return { logs, total, page, size };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 68;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CRlJyNc7.js')).default;
const server_id = "src/routes/(admin)/compliance/pp-consent-log/+page.server.ts";
const imports = ["_app/immutable/nodes/68.BiqfOZeD.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/68.CkZnT9J_.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=68-CokD0q0R.js.map

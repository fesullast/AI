import { l as listAuditLogs } from './audit-CDxWUyzR.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async ({ url }) => {
  const n = Number(url.searchParams.get("page") ?? 1);
  const page = Math.max(1, Number.isFinite(n) ? Math.floor(n) : 1);
  const result = await listAuditLogs({ page, size: 50 });
  return result;
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 64;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-AIov5J72.js')).default;
const server_id = "src/routes/(admin)/audit-logs/+page.server.ts";
const imports = ["_app/immutable/nodes/64.BcP21rWQ.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/64.DLHeKPuY.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=64-B9YUtSOO.js.map

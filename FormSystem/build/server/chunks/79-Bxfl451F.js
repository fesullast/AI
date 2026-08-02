import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async () => {
  const forms = await db.select({
    id: formDefinitions.id,
    title: formDefinitions.title
  }).from(formDefinitions).orderBy(formDefinitions.title);
  const totalEntries = await db.select({ c: sql`count(*)` }).from(formEntries);
  return { forms, totalEntries: totalEntries[0]?.c ?? 0 };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 79;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Do5KGoyR.js')).default;
const server_id = "src/routes/(admin)/monitor/+page.server.ts";
const imports = ["_app/immutable/nodes/79.Cd2TT0-y.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/79.ue7FYq3j.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=79-Bxfl451F.js.map

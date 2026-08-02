import { sql, eq, desc } from 'drizzle-orm';
import { d as db, f as formDefinitions, a as formEntries, u as users } from './index-CiCsy5kU.js';
import { g as getGlobalStats } from './analytics-BHsoCMYi.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './form2-bhg5kxdo.js';

const load = async () => {
  const [formCount, entryCount, userCount, recentEntries, globalStats] = await Promise.all([
    db.select({ count: sql`cast(count(*) as integer)` }).from(formDefinitions),
    db.select({ count: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.isDraft, false)),
    db.select({ count: sql`cast(count(*) as integer)` }).from(users).where(eq(users.isActive, true)),
    db.query.formEntries.findMany({
      where: eq(formEntries.isDraft, false),
      orderBy: [desc(formEntries.submittedAt)],
      limit: 8,
      columns: { id: true, submittedAt: true, formId: true },
      with: { form: { columns: { title: true } } }
    }),
    getGlobalStats()
  ]);
  return {
    stats: {
      forms: formCount[0].count,
      entries: entryCount[0].count,
      users: userCount[0].count
    },
    recentEntries,
    globalStats
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 6;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CfmiQySh.js')).default;
const server_id = "src/routes/(admin)/dashboard/+page.server.ts";
const imports = ["_app/immutable/nodes/6.CYrDtRCt.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/6.DGmlkHvE.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=6--699Ao6O.js.map

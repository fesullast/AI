import { e as error } from './index-4sqywP0I.js';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { desc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (locals.user?.role !== "admin") error(403, "管理者のみ表示できます");
  const rows = db.select({
    id: users.id,
    username: users.username,
    role: users.role,
    isActive: users.isActive,
    lastLoginAt: users.lastLoginAt
  }).from(users).orderBy(desc(users.lastLoginAt)).all();
  return { sessions: rows };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 58;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-cA5DC2BW.js')).default;
const server_id = "src/routes/(admin)/sessions/+page.server.ts";
const imports = ["_app/immutable/nodes/58.BxXdAZ42.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/58.DIa6RzJU.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=58-DB_qVTM4.js.map

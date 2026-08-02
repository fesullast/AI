import { E as teamWorkspaces, u as users, f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { f as fail } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

const load = async () => {
  const db = getDb();
  const workspaces = await db.select().from(teamWorkspaces);
  const allUsers = await db.select({ id: users.id, username: users.username }).from(users);
  const allForms = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions);
  return { workspaces, users: allUsers, forms: allForms };
};
const actions = {
  create: async ({ request }) => {
    const db = getDb();
    const fd = await request.formData();
    const name = fd.get("name")?.trim();
    if (!name) return fail(400, { error: "ワークスペース名は必須です" });
    await db.insert(teamWorkspaces).values({ name, description: fd.get("description") ?? null });
    return { success: true };
  },
  delete: async ({ request }) => {
    const db = getDb();
    const fd = await request.formData();
    const id = parseInt(fd.get("id"));
    if (isNaN(id)) return fail(400);
    await db.delete(teamWorkspaces).where(eq(teamWorkspaces.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 77;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-C9br-f-L.js')).default;
const server_id = "src/routes/(admin)/workspaces/+page.server.ts";
const imports = ["_app/immutable/nodes/77.DuzfT5gB.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=77-C3kVBC_q.js.map

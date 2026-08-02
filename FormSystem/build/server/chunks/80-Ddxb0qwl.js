import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, F as teamAnnouncements } from './index-CiCsy5kU.js';
import { eq, desc } from 'drizzle-orm';
import './index-4sqywP0I.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  requireAdmin(locals);
  const rows = await db.select().from(teamAnnouncements).orderBy(desc(teamAnnouncements.pinned), desc(teamAnnouncements.createdAt));
  return { rows };
};
const actions = {
  create: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const title = String(fd.get("title") ?? "").trim();
    const body = String(fd.get("body") ?? "").trim();
    const pinned = fd.get("pinned") === "1";
    const expiresAt = String(fd.get("expiresAt") ?? "").trim() || null;
    if (!title || !body) return { error: "タイトルと本文は必須です" };
    await db.insert(teamAnnouncements).values({
      title,
      body,
      pinned,
      expiresAt,
      createdBy: locals.user?.id ?? null
    });
    return { success: true };
  },
  delete: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    await db.delete(teamAnnouncements).where(eq(teamAnnouncements.id, id));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 80;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Cq2Vze5S.js')).default;
const server_id = "src/routes/(admin)/announcements/+page.server.ts";
const imports = ["_app/immutable/nodes/80.UxMw6JIV.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/80.B8EuO_eL.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=80-Ddxb0qwl.js.map

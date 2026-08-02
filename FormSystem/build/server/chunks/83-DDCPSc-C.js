import { f as fail } from './index-4sqywP0I.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, I as judgmentRuleSets } from './index-CiCsy5kU.js';
import { eq, sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  requireAdmin(locals);
  const rows = await db.select({
    id: judgmentRuleSets.id,
    name: judgmentRuleSets.name,
    description: judgmentRuleSets.description,
    createdAt: judgmentRuleSets.createdAt,
    conditionCount: sql`(SELECT COUNT(*) FROM judgment_conditions WHERE rule_set_id = ${judgmentRuleSets.id})`
  }).from(judgmentRuleSets).orderBy(judgmentRuleSets.name);
  return { ruleSets: rows };
};
const actions = {
  create: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const name = String(fd.get("name") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim() || null;
    if (!name) return fail(400, { error: "区分名は必須です" });
    try {
      await db.insert(judgmentRuleSets).values({ name, description, createdBy: locals.user?.id ?? null });
    } catch {
      return fail(400, { error: "その区分名は既に使用されています" });
    }
    return { success: true };
  },
  delete: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    await db.delete(judgmentRuleSets).where(eq(judgmentRuleSets.id, Number(fd.get("id"))));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 83;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CQjxApaD.js')).default;
const server_id = "src/routes/(admin)/judgment-rules/+page.server.ts";
const imports = ["_app/immutable/nodes/83.gIHBx5XL.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/83.BagSn6fr.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=83-DDCPSc-C.js.map

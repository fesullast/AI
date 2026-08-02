import { e as error } from './index-4sqywP0I.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, J as judgmentConditions, I as judgmentRuleSets, v as computedFormulas } from './index-CiCsy5kU.js';
import { eq, asc, ne } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, params }) => {
  requireAdmin(locals);
  const id = Number(params.id);
  if (isNaN(id)) error(400, "無効なID");
  const ruleSet = await db.query.judgmentRuleSets.findFirst({ where: eq(judgmentRuleSets.id, id) });
  if (!ruleSet) error(404, "区分が見つかりません");
  const conditions = await db.select().from(judgmentConditions).where(eq(judgmentConditions.ruleSetId, id)).orderBy(asc(judgmentConditions.orderNum));
  const otherRuleSets = await db.select({ id: judgmentRuleSets.id, name: judgmentRuleSets.name }).from(judgmentRuleSets).where(ne(judgmentRuleSets.id, id));
  const formulas = await db.select({ id: computedFormulas.id, name: computedFormulas.name }).from(computedFormulas);
  return { ruleSet, conditions, otherRuleSets, formulas };
};
const actions = {
  addCondition: async ({ locals, params, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const ruleSetId = Number(params.id);
    const type = String(fd.get("type") ?? "field");
    const parentId = fd.get("parentId") ? Number(fd.get("parentId")) : null;
    const operator = fd.get("operator") ? String(fd.get("operator")) : null;
    await db.insert(judgmentConditions).values({
      ruleSetId,
      parentId,
      operator,
      type,
      fieldName: fd.get("fieldName") ? String(fd.get("fieldName")) : null,
      comparator: fd.get("comparator") ? String(fd.get("comparator")) : null,
      value: fd.get("value") ? String(fd.get("value")) : null,
      formulaId: fd.get("formulaId") ? Number(fd.get("formulaId")) : null,
      formulaComparator: fd.get("formulaComparator") ? String(fd.get("formulaComparator")) : null,
      formulaValue: fd.get("formulaValue") ? String(fd.get("formulaValue")) : null,
      refRuleSetId: fd.get("refRuleSetId") ? Number(fd.get("refRuleSetId")) : null,
      orderNum: Number(fd.get("orderNum") ?? 0)
    });
    return { success: true };
  },
  deleteCondition: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    await db.delete(judgmentConditions).where(eq(judgmentConditions.id, Number(fd.get("id"))));
    return { success: true };
  },
  addGroup: async ({ locals, params, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    await db.insert(judgmentConditions).values({
      ruleSetId: Number(params.id),
      type: "group",
      operator: String(fd.get("operator") ?? "and"),
      orderNum: Number(fd.get("orderNum") ?? 0)
    });
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 84;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-xzHOLb-W.js')).default;
const server_id = "src/routes/(admin)/judgment-rules/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/84.DQFwrTyd.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/84.9LW0MgYg.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=84-6ekZyONy.js.map

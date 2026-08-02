import { f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { e as error } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

const load = async ({ params, url }) => {
  const db = getDb();
  const formId = parseInt(params.id);
  if (isNaN(formId)) error(400, "無効なID");
  const form = await db.query.formDefinitions.findFirst({ where: eq(formDefinitions.id, formId) });
  if (!form) error(404, "フォームが見つかりません");
  const def = form.definitionJson;
  const choiceFields = (def.fields ?? []).filter(
    (f) => ["select", "radio", "checkbox"].includes(f.type)
  );
  const rowField = url.searchParams.get("row") ?? "";
  const colField = url.searchParams.get("col") ?? "";
  let crossTab = [];
  if (rowField && colField && rowField !== colField) {
    const entries = await db.select({ data: formEntries.dataJson }).from(formEntries).where(eq(formEntries.formId, formId));
    const counts = {};
    for (const e of entries) {
      const data = e.data;
      const rv = String(data[rowField] ?? "（未入力）");
      const cv = String(data[colField] ?? "（未入力）");
      const key = `${rv}|||${cv}`;
      counts[key] = (counts[key] ?? 0) + 1;
    }
    crossTab = Object.entries(counts).map(([k, count]) => {
      const [rowVal, colVal] = k.split("|||");
      return { rowVal, colVal, count };
    });
  }
  const rowVals = [...new Set(crossTab.map((r) => r.rowVal))].sort();
  const colVals = [...new Set(crossTab.map((r) => r.colVal))].sort();
  return { form, choiceFields, rowField, colField, crossTab, rowVals, colVals };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 15;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DWoLTnSn.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/cross-tab/+page.server.ts";
const imports = ["_app/immutable/nodes/15.1_iQWom1.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=15-DuTgHtAu.js.map

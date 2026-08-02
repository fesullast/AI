import { e as error } from './index-4sqywP0I.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { eq, sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, params }) => {
  requireAdmin(locals);
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なフォームIDです");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId)
  });
  if (!form) error(404, "フォームが見つかりません");
  const defJson = form.definitionJson;
  const fields = defJson?.fields ?? [];
  const [{ totalEntries }] = await db.select({ totalEntries: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.formId, formId));
  const pageBreaks = fields.filter((f) => f.type === "page_break").length;
  const pages = pageBreaks + 1;
  const heavyTypes = /* @__PURE__ */ new Set(["datagrid", "chart", "map", "canvas_draw", "qr_scan", "barcode_scan"]);
  const heavyFields = fields.filter((f) => heavyTypes.has(f.type));
  const complexityScore = fields.length + heavyFields.length * 3 + pages;
  return {
    form: { id: form.id, title: form.title },
    fieldCount: fields.length,
    pages,
    heavyFields: heavyFields.map((f) => ({ type: f.type, label: f.label ?? f.id })),
    complexityScore,
    totalEntries
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 32;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D6aj2FbD.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/profiler/+page.server.ts";
const imports = ["_app/immutable/nodes/32.CjpPcsVs.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/32.7kTCw7-H.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=32-DPAy7-It.js.map

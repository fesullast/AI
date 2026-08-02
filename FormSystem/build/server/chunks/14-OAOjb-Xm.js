import { e as error } from './index-4sqywP0I.js';
import { a as getFormStats, b as getFieldStats } from './analytics-BHsoCMYi.js';
import { d as db, f as formDefinitions } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import './form2-bhg5kxdo.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params }) => {
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なフォームIDです");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true }
  });
  if (!form) error(404, "フォームが見つかりません");
  const [stats, fieldStats] = await Promise.all([
    getFormStats(formId),
    getFieldStats(formId)
  ]);
  return { form, stats, fieldStats };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 14;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BbNoFv6p.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/+page.server.ts";
const imports = ["_app/immutable/nodes/14.CAPFQTSo.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/14.BAqLGpAp.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=14-OAOjb-Xm.js.map

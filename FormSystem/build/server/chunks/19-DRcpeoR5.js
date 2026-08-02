import { e as error } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { eq, sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const API_COST_PER_ENTRY_JPY = 0.1;
const STORAGE_COST_PER_MB_JPY = 0.02;
const AVG_ENTRY_SIZE_KB = 8;
const load = async ({ params }) => {
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なフォームIDです");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true }
  });
  if (!form) error(404, "フォームが見つかりません");
  const [{ totalEntries }] = await db.select({ totalEntries: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.formId, formId));
  const storageMB = totalEntries * AVG_ENTRY_SIZE_KB / 1024;
  const apiCost = totalEntries * API_COST_PER_ENTRY_JPY;
  const storageCost = storageMB * STORAGE_COST_PER_MB_JPY;
  const totalCost = apiCost + storageCost;
  return { form, totalEntries, storageMB, apiCost, storageCost, totalCost };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 19;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-C_4wtkPi.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/cost-estimate/+page.server.ts";
const imports = ["_app/immutable/nodes/19.DHHZYNk8.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/19.Ir9liAva.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=19-DRcpeoR5.js.map

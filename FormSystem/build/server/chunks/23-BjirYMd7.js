import { e as error } from './index-4sqywP0I.js';
import { f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { l as listFormVersions, g as getFormVersion, d as diffFormDefinitions } from './form-version-j7MBHzaZ.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, url }) => {
  const formId = parseInt(params.id);
  if (isNaN(formId)) throw error(404);
  const db = getDb();
  const forms = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId));
  if (!forms[0]) throw error(404);
  const versions = await listFormVersions(formId);
  const v1 = parseInt(url.searchParams.get("v1") ?? "0");
  const v2 = parseInt(url.searchParams.get("v2") ?? "0");
  let diff = null;
  let prevDef = null;
  let nextDef = null;
  if (v1 > 0 && v2 > 0) {
    const ver1 = await getFormVersion(formId, v1);
    const ver2 = await getFormVersion(formId, v2);
    if (ver1 && ver2) {
      prevDef = ver1.definitionJson;
      nextDef = ver2.definitionJson;
      diff = diffFormDefinitions(ver1.definitionJson, ver2.definitionJson);
    }
  } else if (versions.length > 0) {
    const latestFull = await getFormVersion(formId, versions[0].version);
    if (latestFull) {
      prevDef = latestFull.definitionJson;
      nextDef = forms[0].definitionJson;
      diff = diffFormDefinitions(latestFull.definitionJson, forms[0].definitionJson);
    }
  }
  return { form: forms[0], versions, diff, v1, v2, prevDef, nextDef };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 23;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-ieP9osM4.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/diff/+page.server.ts";
const imports = ["_app/immutable/nodes/23.BNLqYLOV.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=23-BjirYMd7.js.map

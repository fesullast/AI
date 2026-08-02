import { g as generateComplianceReport, a as getJisReport } from './compliance-report-CJHCBCis.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async () => {
  const [report, jis] = await Promise.all([
    generateComplianceReport(30),
    Promise.resolve(getJisReport())
  ]);
  return { report, jis };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 74;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D8EGiWCo.js')).default;
const server_id = "src/routes/(admin)/compliance/report/+page.server.ts";
const imports = ["_app/immutable/nodes/74.S4r_5UOE.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/74.BNJrEz_4.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=74-Bpe9Mibl.js.map

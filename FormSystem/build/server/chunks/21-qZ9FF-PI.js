import { e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, locals, url }) => {
  if (!locals.user) error(401, "認証が必要です");
  const form = await getForm(Number(params.id));
  if (!form) error(404, "フォームが見つかりません");
  const origin = url.origin;
  const formUrl = `${origin}/form/${form.id}`;
  return { form, formUrl, origin };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 21;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-r6XWKicR.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/embed/+page.server.ts";
const imports = ["_app/immutable/nodes/21.Hc44qLqc.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/21.CU7d5_hz.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=21-qZ9FF-PI.js.map

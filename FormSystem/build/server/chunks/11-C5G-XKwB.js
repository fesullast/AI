import { e as error } from './index-4sqywP0I.js';
import { g as getEntry } from './entry-BbdOH3B3.js';
import { s as sortedFields } from './form2-bhg5kxdo.js';
import './utils-BAX50FA_.js';
import 'drizzle-orm';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './notification-B9eGA6_R.js';
import 'node:crypto';

const load = async ({ params }) => {
  const entry = await getEntry(Number(params.entryId));
  if (!entry) error(404, "入力データが見つかりません");
  if (entry.form.id !== Number(params.id)) error(404, "フォームが一致しません");
  const fields = sortedFields(entry.form.definitionJson).filter(
    (f) => ![
      "label",
      "image",
      "video",
      "form_link",
      "url_button",
      "mail_button",
      "help_button",
      "tab",
      "weather",
      "chart",
      "count",
      "reaction",
      "page_break"
    ].includes(f.type)
  );
  return { entry, fields };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 11;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DhY2xTu0.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/entries/[entryId]/receipt/+page.server.ts";
const imports = ["_app/immutable/nodes/11.C6VB41fA.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/11.-wdGCjjA.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=11-C5G-XKwB.js.map

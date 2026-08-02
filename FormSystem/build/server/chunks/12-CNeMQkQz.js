import { e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { f as fetchFormSourceRows } from './datagrid-source-VktOCbju.js';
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
import './form2-bhg5kxdo.js';

const load = async ({ params, locals }) => {
  const form = await getForm(Number(params.id));
  if (!form) error(404, "フォームが見つかりません");
  const dbGridData = {};
  for (const field of form.definitionJson?.fields ?? []) {
    if (field.type !== "datagrid") continue;
    const src = field.formSource;
    if (!src?.formId) continue;
    try {
      dbGridData[field.name] = JSON.stringify(
        fetchFormSourceRows(src, {}, { formId: form.id, fieldName: field.name })
      );
    } catch (e) {
      console.error(`DataGrid formSource fetch error [${field.name}]:`, e);
    }
  }
  return { form, isGuest: !locals.user, dbGridData };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 12;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BPpHBDVH.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/preview/+page.server.ts";
const imports = ["_app/immutable/nodes/12.BmXS2BNA.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Dhlb8atQ.js","_app/immutable/chunks/Dw47ToxS.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/dNukMSIc.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/DRUDJCI0.js"];
const stylesheets = ["_app/immutable/assets/DynamicForm.D3fwqNCo.css","_app/immutable/assets/12.DBqK-cKs.css","_app/immutable/assets/vendor-leaflet.CIGW-MKW.css","_app/immutable/assets/MapField.C12qw_wq.css","_app/immutable/assets/WeatherDisplay.D8F3DAo0.css","_app/immutable/assets/ChartField.BbC9MHzp.css","_app/immutable/assets/CountField.BmWcHrLe.css","_app/immutable/assets/ReactionField._wp_qgYI.css","_app/immutable/assets/EvaluationField.DVjz-_8m.css","_app/immutable/assets/VoiceControl.Brxk36-9.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=12-CNeMQkQz.js.map

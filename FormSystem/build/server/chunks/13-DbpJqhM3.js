import { f as fail, e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { l as listConversionSets } from './conversion-DmoJYjQJ.js';
import { d as db, a as formEntries } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, locals }) => {
  if (!locals.user) error(401);
  const form = await getForm(Number(params.id));
  if (!form) error(404, "フォームが見つかりません");
  const conversionSets = await listConversionSets();
  return { form, conversionSets };
};
const actions = {
  /**
   * 印刷ページからデータ登録（管理者用 — 公開状態に関わらず登録可）
   */
  register: async ({ request, params, locals, getClientAddress }) => {
    if (!locals.user) return fail(401, { error: "認証が必要です" });
    const formId = Number(params.id);
    const form = await getForm(formId);
    if (!form) return fail(404, { error: "フォームが見つかりません" });
    const fd = await request.formData();
    const dataRaw = String(fd.get("data") ?? "{}");
    let data;
    try {
      data = JSON.parse(dataRaw);
    } catch {
      return fail(400, { error: "データの形式が不正です" });
    }
    try {
      const [entry] = await db.insert(formEntries).values({
        formId,
        dataJson: data,
        submittedBy: locals.user.id,
        ipAddress: getClientAddress(),
        status: "new"
      }).returning({ id: formEntries.id });
      return { registered: true, entryId: entry.id };
    } catch (e) {
      return fail(500, { error: String(e) });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 13;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Cwg0_TjD.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/print/+page.server.ts";
const imports = ["_app/immutable/nodes/13.BI92LxGO.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Dhlb8atQ.js","_app/immutable/chunks/Dw47ToxS.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/dNukMSIc.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/DRUDJCI0.js","_app/immutable/chunks/DiMfj4GJ.js"];
const stylesheets = ["_app/immutable/assets/DynamicForm.D3fwqNCo.css","_app/immutable/assets/13.DeS0LUYb.css","_app/immutable/assets/vendor-leaflet.CIGW-MKW.css","_app/immutable/assets/MapField.C12qw_wq.css","_app/immutable/assets/WeatherDisplay.D8F3DAo0.css","_app/immutable/assets/ChartField.BbC9MHzp.css","_app/immutable/assets/CountField.BmWcHrLe.css","_app/immutable/assets/ReactionField._wp_qgYI.css","_app/immutable/assets/EvaluationField.DVjz-_8m.css","_app/immutable/assets/VoiceControl.Brxk36-9.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=13-DbpJqhM3.js.map

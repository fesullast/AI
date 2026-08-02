import { e as error } from './index-4sqywP0I.js';
import { f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { s as saveFormVersion, r as rollbackFormVersion, l as listFormVersions } from './form-version-j7MBHzaZ.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, locals }) => {
  const formId = parseInt(params.id);
  if (isNaN(formId)) throw error(404, "フォームが見つかりません");
  const db = getDb();
  const forms = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId));
  if (!forms[0]) throw error(404, "フォームが見つかりません");
  const versions = await listFormVersions(formId);
  return { form: forms[0], versions };
};
const actions = {
  rollback: async ({ params, request, locals }) => {
    const formId = parseInt(params.id);
    const data = await request.formData();
    const version = parseInt(data.get("version"));
    const userId = locals.user?.id ?? "system";
    const ok = await rollbackFormVersion(formId, version, userId);
    if (!ok) throw error(400, "ロールバック失敗");
    return { success: true, message: `バージョン${version}にロールバックしました` };
  },
  saveVersion: async ({ params, request, locals }) => {
    const formId = parseInt(params.id);
    const data = await request.formData();
    const changeNote = data.get("changeNote");
    const userId = locals.user?.id ?? "system";
    const db = getDb();
    const forms = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId));
    if (!forms[0]) throw error(404);
    await saveFormVersion(formId, forms[0].definitionJson, forms[0].title, changeNote, userId);
    return { success: true, message: "バージョンを保存しました" };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 22;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Cv6QOBn2.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/versions/+page.server.ts";
const imports = ["_app/immutable/nodes/22.D8No-JXP.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=22-CkLGmy47.js.map

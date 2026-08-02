import { e as error } from './index-4sqywP0I.js';
import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const CHECKLIST_KEY = "compliance_checklist";
const NOTES_KEY = "compliance_checklist_notes";
const load = async ({ locals }) => {
  if (locals.user?.role !== "admin") error(403, "管理者のみ");
  const row = db.select({ value: systemSettings.value }).from(systemSettings).where(eq(systemSettings.key, CHECKLIST_KEY)).get();
  const notesRow = db.select({ value: systemSettings.value }).from(systemSettings).where(eq(systemSettings.key, NOTES_KEY)).get();
  const checked = row?.value ? JSON.parse(row.value) : [];
  const notes = notesRow?.value ? JSON.parse(notesRow.value) : {};
  return { checked, notes };
};
const actions = {
  save: async ({ request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "管理者のみ");
    const data = await request.formData();
    const checked = data.getAll("checked").map(String);
    const notes = {};
    for (const [key, val] of data.entries()) {
      if (key.startsWith("note_")) {
        const id = key.slice(5);
        const v = String(val).slice(0, 500);
        if (v) notes[id] = v;
      }
    }
    db.insert(systemSettings).values({ key: CHECKLIST_KEY, value: JSON.stringify(checked), description: "法令対応チェックリスト" }).onConflictDoUpdate({ target: systemSettings.key, set: { value: JSON.stringify(checked) } }).run();
    db.insert(systemSettings).values({ key: NOTES_KEY, value: JSON.stringify(notes), description: "法令対応チェックリストメモ" }).onConflictDoUpdate({ target: systemSettings.key, set: { value: JSON.stringify(notes) } }).run();
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 67;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CNTrvOlr.js')).default;
const server_id = "src/routes/(admin)/compliance/+page.server.ts";
const imports = ["_app/immutable/nodes/67.BCPdo-P6.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/8TEPSe2F.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js"];
const stylesheets = ["_app/immutable/assets/67.7smF-hAJ.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=67-gdRMmmI3.js.map

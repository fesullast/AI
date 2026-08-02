import { f as fail } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { and, eq, lt } from 'drizzle-orm';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const ARCHIVE_DIR = process.env.ARCHIVE_DIR ?? "./data/archives";
async function archiveOldEntries(beforeDays = 365) {
  const db2 = getDb();
  const cutoff = /* @__PURE__ */ new Date();
  cutoff.setDate(cutoff.getDate() - beforeDays);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  const entries = await db2.select().from(formEntries).where(lt(formEntries.submittedAt, cutoffStr));
  if (entries.length === 0) return { archived: 0, errors: 0 };
  await mkdir(ARCHIVE_DIR, { recursive: true });
  const archiveFile = join(ARCHIVE_DIR, `entries_${cutoffStr.replace(/-/g, "")}_${Date.now()}.json`);
  await writeFile(archiveFile, JSON.stringify(entries, null, 2), "utf-8");
  let errors = 0;
  for (const entry of entries) {
    try {
      await db2.delete(formEntries).where(eq(formEntries.id, entry.id));
    } catch {
      errors++;
    }
  }
  return { archived: entries.length - errors, errors };
}
async function archiveFormEntries(formId, beforeDays = 365) {
  const db2 = getDb();
  const cutoff = /* @__PURE__ */ new Date();
  cutoff.setDate(cutoff.getDate() - beforeDays);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  const entries = await db2.select().from(formEntries).where(and(eq(formEntries.formId, formId), lt(formEntries.submittedAt, cutoffStr)));
  if (entries.length === 0) return { archived: 0 };
  await mkdir(ARCHIVE_DIR, { recursive: true });
  const archiveFile = join(ARCHIVE_DIR, `form${formId}_${cutoffStr.replace(/-/g, "")}.json`);
  await writeFile(archiveFile, JSON.stringify(entries, null, 2), "utf-8");
  for (const entry of entries) {
    await db2.delete(formEntries).where(eq(formEntries.id, entry.id));
  }
  return { archived: entries.length };
}
function listArchiveFiles() {
  try {
    const { readdirSync } = require("fs");
    return readdirSync(ARCHIVE_DIR).filter((f) => f.endsWith(".json")).sort().reverse();
  } catch {
    return [];
  }
}
const load = async () => {
  const forms = await db.select({ id: formDefinitions.id, title: formDefinitions.title }).from(formDefinitions);
  const archiveFiles = listArchiveFiles();
  return { forms, archiveFiles };
};
const actions = {
  archiveAll: async ({ request }) => {
    const fd = await request.formData();
    const beforeDays = Number(fd.get("beforeDays") ?? 365);
    try {
      const result = await archiveOldEntries(beforeDays);
      return { success: true, ...result };
    } catch (e) {
      return fail(500, { error: e.message });
    }
  },
  archiveForm: async ({ request }) => {
    const fd = await request.formData();
    const formId = Number(fd.get("formId"));
    const beforeDays = Number(fd.get("beforeDays") ?? 365);
    if (!formId) return fail(400, { error: "フォームIDが必要です" });
    try {
      const result = await archiveFormEntries(formId, beforeDays);
      return { success: true, ...result };
    } catch (e) {
      return fail(500, { error: e.message });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 54;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DwQM8DWX.js')).default;
const server_id = "src/routes/(admin)/settings/archive/+page.server.ts";
const imports = ["_app/immutable/nodes/54.b2m9OVfY.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js"];
const stylesheets = ["_app/immutable/assets/54.GYOXIVw8.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=54-DYsBNFA2.js.map

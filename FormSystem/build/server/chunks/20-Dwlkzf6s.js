import { e as error } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { eq, desc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ params, url }) => {
  const formId = Number(params.id);
  if (isNaN(formId)) error(400, "無効なフォームIDです");
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true }
  });
  if (!form) error(404, "フォームが見つかりません");
  const scoreField = url.searchParams.get("scoreField") ?? "";
  const limit = Math.min(100, Math.max(10, Number(url.searchParams.get("limit") ?? 20)));
  const entries = await db.select().from(formEntries).where(eq(formEntries.formId, formId)).orderBy(desc(formEntries.submittedAt)).limit(200);
  const ranked = entries.map((e, idx) => {
    const raw = e.dataJson;
    const score = scoreField && raw[scoreField] != null ? Number(raw[scoreField]) : null;
    return { rank: idx + 1, entryId: e.id, submittedAt: e.submittedAt, score };
  }).filter((r) => r.score !== null).sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, limit).map((r, i) => ({ ...r, rank: i + 1 }));
  return { form, ranked, scoreField, limit };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 20;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-zPwDZIWC.js')).default;
const server_id = "src/routes/(admin)/forms/[id]/analytics/ranking/+page.server.ts";
const imports = ["_app/immutable/nodes/20.C147_Zwj.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/20.01MqLG0N.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=20-Dwlkzf6s.js.map

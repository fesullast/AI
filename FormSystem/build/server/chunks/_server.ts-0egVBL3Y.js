import { e as error } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { s as sortedFields } from './form2-bhg5kxdo.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function toCsvCell(val) {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}
const GET = async ({ params, url, locals }) => {
  if (!locals.user) error(401);
  const formId = Number(params.id);
  const entryId = Number(url.searchParams.get("entryId") ?? 0) || null;
  const formRow = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId)).limit(1);
  if (!formRow.length) error(404, "フォームが見つかりません");
  formRow[0].definitionJson;
  const fields = sortedFields(formRow[0].definitionJson);
  const title = formRow[0].title;
  const templateFields = fields.filter((f) => {
    return !["page_break", "label", "image", "video", "url", "url_button", "mail_button", "help_button"].includes(f.type);
  }).map((f, i) => ({
    field: f,
    col: f.excelColumn ?? String.fromCharCode(65 + i % 26),
    label: f.excelLabel ?? f.label
  }));
  let entryData = {};
  if (entryId) {
    const rows = await db.select().from(formEntries).where(eq(formEntries.id, entryId)).limit(1);
    if (rows.length) entryData = rows[0].dataJson ?? {};
  }
  const header = templateFields.map((tf) => toCsvCell(tf.label)).join(",");
  const dataRow = templateFields.map((tf) => toCsvCell(entryData[tf.field.name] ?? "")).join(",");
  const csvLines = [header, dataRow];
  const csv = "\uFEFF" + csvLines.join("\r\n");
  const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const safeName = title.replace(/[^\w\-]/g, "_");
  const filename = entryId ? `${safeName}_${entryId}_${dateStr}.csv` : `${safeName}_template_${dateStr}.csv`;
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-0egVBL3Y.js.map

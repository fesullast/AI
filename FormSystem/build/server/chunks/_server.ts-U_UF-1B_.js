import { e as error, j as json } from './index-4sqywP0I.js';
import { sql } from 'drizzle-orm';
import { d as db } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const GET = async ({ params }) => {
  const formId = Number(params.formId);
  if (!formId || isNaN(formId)) error(400, "Invalid formId");
  const row = db.get(
    sql.raw(`
      SELECT
        fd.id,
        fd.title,
        fd.published,
        fd.view_count,
        fd.updated_at,
        fd.definition_json,
        COUNT(e.id) AS entry_count,
        MAX(e.submitted_at) AS last_entry_at
      FROM form_definitions fd
      LEFT JOIN entries e ON e.form_id = fd.id AND e.is_draft = 0
      WHERE fd.id = ${formId}
      GROUP BY fd.id
    `)
  );
  if (!row) error(404, "Form not found");
  let fieldCount = 0;
  let hasRequiredFields = false;
  try {
    const def = JSON.parse(String(row.definition_json ?? "{}"));
    const fields = def.fields ?? [];
    fieldCount = fields.length;
    hasRequiredFields = fields.some((f) => f.required);
  } catch {
  }
  const status = row.published ? "published" : "draft";
  return json({
    formId,
    title: row.title ?? "",
    status,
    fieldCount,
    hasRequiredFields,
    viewCount: Number(row.view_count ?? 0),
    entryCount: Number(row.entry_count ?? 0),
    lastEntryAt: row.last_entry_at ?? null,
    updatedAt: row.updated_at ?? null,
    healthy: row.published === 1,
    checkedAt: (/* @__PURE__ */ new Date()).toISOString()
  });
};

export { GET };
//# sourceMappingURL=_server.ts-U_UF-1B_.js.map

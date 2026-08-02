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

const POST = async ({ request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin" && user.role !== "system") {
    const authHeader = request.headers.get("Authorization") ?? "";
    const cronSecret = process.env.CRON_SECRET ?? "";
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      error(403, "Forbidden");
    }
  }
  let forms;
  try {
    forms = db.all(
      sql.raw(`SELECT id, title, definition_json FROM form_definitions WHERE status = 'published'`)
    );
  } catch (err) {
    console.error("[auto-archive] SELECT form_definitions failed", err);
    return json({ ok: false, error: "query_failed", processedForms: 0, results: [], ranAt: (/* @__PURE__ */ new Date()).toISOString() }, { status: 200 });
  }
  const results = [];
  for (const form of forms) {
    let archiveDays;
    try {
      const def = JSON.parse(form.definition_json ?? "{}");
      archiveDays = def.autoArchiveDays;
    } catch {
      continue;
    }
    if (!archiveDays || archiveDays <= 0) continue;
    const cutoff = new Date(Date.now() - archiveDays * 864e5).toISOString();
    try {
      const result = db.run(
        sql.raw(`
          UPDATE form_entries
          SET status = 'archived'
          WHERE form_id = ${form.id}
            AND is_draft = 0
            AND status <> 'archived'
            AND submitted_at < '${cutoff}'
        `)
      );
      results.push({
        formId: form.id,
        title: form.title,
        archived: result.changes ?? 0
      });
    } catch (err) {
      console.error(`[auto-archive] UPDATE form_entries failed (formId=${form.id})`, err);
      results.push({ formId: form.id, title: form.title, archived: 0 });
    }
  }
  return json({
    ok: true,
    processedForms: results.length,
    results,
    ranAt: (/* @__PURE__ */ new Date()).toISOString()
  });
};

export { POST };
//# sourceMappingURL=_server.ts-2F0bHMrK.js.map

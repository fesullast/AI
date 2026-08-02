import { j as json } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

async function cleanupExpiredEntries() {
  const forms = await db.select({ id: formDefinitions.id, retentionDays: formDefinitions.retentionDays }).from(formDefinitions).where(sql`retention_days IS NOT NULL AND retention_days > 0`);
  let deleted = 0;
  for (const form of forms) {
    if (!form.retentionDays) continue;
    const result = db.run(
      sql.raw(
        `DELETE FROM form_entries WHERE form_id = ${form.id} AND submitted_at < datetime('now', '-${form.retentionDays} days')`
      )
    );
    deleted += result.changes ?? 0;
  }
  return deleted;
}
const POST = async ({ request }) => {
  const auth = request.headers.get("authorization") ?? "";
  const secret = process.env.CLEANUP_SECRET ?? "";
  if (secret && auth !== `Bearer ${secret}`) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  const deleted = await cleanupExpiredEntries();
  return json({ deleted });
};

export { POST };
//# sourceMappingURL=_server.ts-dTEHn37x.js.map

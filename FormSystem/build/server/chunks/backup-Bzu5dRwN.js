import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { eq } from 'drizzle-orm';
import { d as db, f as formDefinitions, k as sqlite } from './index-CiCsy5kU.js';

const BACKUP_DIR = "./data/backups";
async function backupDatabase() {
  mkdirSync(BACKUP_DIR, { recursive: true });
  const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/T/, "_").replace(/:/g, "-").slice(0, 19);
  const filename = `app_backup_${timestamp}.db`;
  const backupPath = join(BACKUP_DIR, filename);
  await sqlite.backup(backupPath);
  return { path: backupPath, filename };
}
async function exportFormDefinition(formId) {
  const form = await db.query.formDefinitions.findFirst({
    where: eq(formDefinitions.id, formId),
    columns: { id: true, title: true, description: true, status: true, definitionJson: true }
  });
  if (!form) return null;
  return {
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    form: {
      id: form.id,
      title: form.title,
      description: form.description,
      status: form.status,
      definition: form.definitionJson
    }
  };
}

export { backupDatabase as b, exportFormDefinition as e };
//# sourceMappingURL=backup-Bzu5dRwN.js.map

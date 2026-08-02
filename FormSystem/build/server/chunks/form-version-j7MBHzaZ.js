import { b as formVersions, f as formDefinitions, g as getDb } from './index-CiCsy5kU.js';
import { eq, desc, and } from 'drizzle-orm';

async function saveFormVersion(formId, definition, title, changeNote, createdBy) {
  const db = getDb();
  db.transaction((tx) => {
    const existing = tx.select({ version: formVersions.version }).from(formVersions).where(eq(formVersions.formId, formId)).orderBy(desc(formVersions.version)).limit(1).all();
    const nextVersion = existing.length > 0 ? existing[0].version + 1 : 1;
    tx.insert(formVersions).values({
      formId,
      version: nextVersion,
      definitionJson: definition,
      title,
      changeNote,
      createdBy
    }).run();
  });
}
async function listFormVersions(formId) {
  const db = getDb();
  return db.select({
    id: formVersions.id,
    version: formVersions.version,
    title: formVersions.title,
    changeNote: formVersions.changeNote,
    createdBy: formVersions.createdBy,
    createdAt: formVersions.createdAt
  }).from(formVersions).where(eq(formVersions.formId, formId)).orderBy(desc(formVersions.version));
}
async function getFormVersion(formId, version) {
  const db = getDb();
  const rows = await db.select().from(formVersions).where(and(eq(formVersions.formId, formId), eq(formVersions.version, version)));
  return rows[0] ?? null;
}
async function rollbackFormVersion(formId, version, updatedBy) {
  const db = getDb();
  const ver = await getFormVersion(formId, version);
  if (!ver) return false;
  const current = await db.select().from(formDefinitions).where(eq(formDefinitions.id, formId));
  if (!current[0]) return false;
  await saveFormVersion(formId, current[0].definitionJson, current[0].title, `バージョン${version}へロールバック前の自動保存`, updatedBy);
  await db.update(formDefinitions).set({ definitionJson: ver.definitionJson, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(formDefinitions.id, formId));
  return true;
}
function diffFormDefinitions(prev, next) {
  const prevFields = new Map(prev.fields.map((f) => [f.name, f]));
  const nextFields = new Map(next.fields.map((f) => [f.name, f]));
  const added = [];
  const removed = [];
  const modified = [];
  const unchanged = [];
  for (const [name, nextF] of nextFields) {
    if (!prevFields.has(name)) {
      added.push(name);
    } else {
      const prevF = prevFields.get(name);
      if (JSON.stringify(prevF) !== JSON.stringify(nextF)) {
        modified.push(name);
      } else {
        unchanged.push(name);
      }
    }
  }
  for (const name of prevFields.keys()) {
    if (!nextFields.has(name)) removed.push(name);
  }
  return { added, removed, modified, unchanged };
}

export { diffFormDefinitions as d, getFormVersion as g, listFormVersions as l, rollbackFormVersion as r, saveFormVersion as s };
//# sourceMappingURL=form-version-j7MBHzaZ.js.map

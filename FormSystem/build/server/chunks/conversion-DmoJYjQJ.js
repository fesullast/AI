import { asc, eq, inArray } from 'drizzle-orm';
import { d as db, i as conversionSets } from './index-CiCsy5kU.js';

const SYSTEM_CONVERSION_PRESETS = [
  // ── 例: 性別コード ────────────────────────────────────────────
  // {
  //   name: '性別',
  //   description: '性別コードの変換',
  //   mappings: [
  //     { from: '1', to: '男性' },
  //     { from: '2', to: '女性' },
  //     { from: '9', to: 'その他' },
  //   ],
  // },
];
async function listConversionSets() {
  return db.select().from(conversionSets).orderBy(asc(conversionSets.name)).all();
}
async function getConversionSet(id) {
  const rows = db.select().from(conversionSets).where(eq(conversionSets.id, id)).limit(1).all();
  return rows[0] ?? null;
}
async function createConversionSet(data) {
  const [row] = await db.insert(conversionSets).values({
    name: data.name,
    description: data.description,
    mappings: data.mappings,
    isSystem: false,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  }).returning({ id: conversionSets.id });
  return row.id;
}
async function updateConversionSet(id, data) {
  const row = await getConversionSet(id);
  if (row?.isSystem) throw new Error("システム管理の変換区分は変更できません");
  await db.update(conversionSets).set({ ...data, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(conversionSets.id, id));
}
async function deleteConversionSet(id) {
  const row = await getConversionSet(id);
  if (row?.isSystem) throw new Error("システム管理の変換区分は削除できません");
  await db.delete(conversionSets).where(eq(conversionSets.id, id));
}
function getConversionMappingsByNames(names) {
  if (!names.length) return {};
  const rows = db.select().from(conversionSets).where(inArray(conversionSets.name, names)).all();
  const result = {};
  for (const row of rows) {
    result[row.name] = row.mappings ?? [];
  }
  return result;
}
function syncSystemConversionPresets() {
  for (const preset of SYSTEM_CONVERSION_PRESETS) {
    const existing = db.select().from(conversionSets).where(eq(conversionSets.name, preset.name)).limit(1).get();
    if (existing) {
      db.update(conversionSets).set({
        description: preset.description,
        mappings: preset.mappings,
        isSystem: true,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }).where(eq(conversionSets.id, existing.id)).run();
    } else {
      db.insert(conversionSets).values({
        name: preset.name,
        description: preset.description,
        mappings: preset.mappings,
        isSystem: true,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }).run();
    }
  }
}

export { createConversionSet as c, deleteConversionSet as d, getConversionMappingsByNames as g, listConversionSets as l, syncSystemConversionPresets as s, updateConversionSet as u };
//# sourceMappingURL=conversion-DmoJYjQJ.js.map

import { eq, asc } from 'drizzle-orm';
import { d as db, l as sqlQueries, k as sqlite } from './index-CiCsy5kU.js';

const MAX_ROWS = 1e4;
function validateSelectSql(rawSql) {
  const stripped = rawSql.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/--[^\n]*/g, " ").trim();
  if (!/^SELECT\s/i.test(stripped)) {
    throw new Error("SELECT 文のみ登録できます");
  }
  if (/\b(INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|TRUNCATE|ATTACH|DETACH|PRAGMA)\b/i.test(stripped)) {
    throw new Error("データ変更・DDL・PRAGMA は使用できません");
  }
}
async function listSqlQueries() {
  return db.select().from(sqlQueries).orderBy(asc(sqlQueries.name)).all();
}
async function getSqlQuery(id) {
  return db.select().from(sqlQueries).where(eq(sqlQueries.id, id)).limit(1).get() ?? null;
}
async function createSqlQuery(data) {
  validateSelectSql(data.sqlText);
  const [row] = await db.insert(sqlQueries).values({
    name: data.name,
    description: data.description,
    sqlText: data.sqlText,
    cacheTtlSec: data.cacheTtlSec ?? 0,
    externalDbId: data.externalDbId ?? null,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  }).returning({ id: sqlQueries.id });
  return row.id;
}
async function updateSqlQuery(id, data) {
  if (data.sqlText !== void 0) validateSelectSql(data.sqlText);
  await db.update(sqlQueries).set({ ...data, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(sqlQueries.id, id));
}
async function deleteSqlQuery(id) {
  await db.delete(sqlQueries).where(eq(sqlQueries.id, id));
}
const cache = /* @__PURE__ */ new Map();
function runSqlQuery(id, sqlText, cacheTtlSec, params = {}) {
  const useCache = cacheTtlSec > 0 && Object.keys(params).length === 0;
  if (useCache) {
    const hit = cache.get(id);
    if (hit && Date.now() < hit.expiresAt) return hit.rows;
  }
  const limitedSql = /\bLIMIT\b/i.test(sqlText) ? sqlText : `${sqlText} LIMIT ${MAX_ROWS}`;
  const stmt = sqlite.prepare(limitedSql);
  const rows = stmt.all(params);
  if (useCache) {
    cache.set(id, { rows, expiresAt: Date.now() + cacheTtlSec * 1e3 });
  }
  return rows;
}

export { createSqlQuery as c, deleteSqlQuery as d, getSqlQuery as g, listSqlQueries as l, runSqlQuery as r, updateSqlQuery as u, validateSelectSql as v };
//# sourceMappingURL=sql-query-CKlCkTiR.js.map

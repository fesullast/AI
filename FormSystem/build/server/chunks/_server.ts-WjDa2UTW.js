import { e as error, j as json } from './index-4sqywP0I.js';
import { g as getSqlQuery, r as runSqlQuery } from './sql-query-CKlCkTiR.js';
import './utils-BAX50FA_.js';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const POST = async ({ params, request, locals }) => {
  if (!locals.user) error(401, "認証が必要です");
  const id = parseInt(params.id, 10);
  if (!Number.isFinite(id)) error(400, "無効なID");
  const query = await getSqlQuery(id);
  if (!query) error(404, "クエリが見つかりません");
  let params_ = {};
  try {
    const body = await request.json().catch(() => ({}));
    params_ = body?.params ?? {};
  } catch {
  }
  try {
    const rows = runSqlQuery(id, query.sqlText, query.cacheTtlSec, params_);
    return json({ rows });
  } catch (e) {
    error(400, String(e));
  }
};

export { POST };
//# sourceMappingURL=_server.ts-WjDa2UTW.js.map

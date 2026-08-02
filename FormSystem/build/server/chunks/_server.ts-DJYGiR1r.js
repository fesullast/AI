import { e as error, j as json } from './index-4sqywP0I.js';
import { s as saveGridRowStatus } from './datagrid-source-VktOCbju.js';
import { r as readJsonBody, a as resolveGridRequest } from './grid-access-B--TsHzK.js';
import './utils-BAX50FA_.js';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './form2-bhg5kxdo.js';
import './form-DeWeT82d.js';
import 'zod';
import './role-BtHtxK6P.js';

const MAX_CHANGES = 500;
const POST = async ({ params, locals, request }) => {
  if (!locals.user) error(401, "処理済チェックの更新にはログインが必要です");
  const body = await readJsonBody(request);
  const { formId, fieldName, src, userId } = await resolveGridRequest(params.id, String(body?.fieldName ?? ""), locals);
  if (!src.enableStatus) error(400, "このデータグリッドでは処理済チェックが有効になっていません");
  const rawChanges = Array.isArray(body?.changes) ? body.changes : null;
  if (!rawChanges) error(400, "changes は配列で指定してください");
  if (rawChanges.length > MAX_CHANGES) error(400, `一度に更新できるのは ${MAX_CHANGES} 件までです`);
  const changes = [];
  for (const c of rawChanges) {
    const rowKey = Number(c?.rowKey);
    if (!Number.isInteger(rowKey) || rowKey <= 0) continue;
    changes.push({ rowKey, done: !!c?.done });
  }
  const saved = saveGridRowStatus({ formId, fieldName }, src.formId, changes, userId);
  return json({ saved });
};

export { POST };
//# sourceMappingURL=_server.ts-DJYGiR1r.js.map

import { j as json } from './index-4sqywP0I.js';
import { f as fetchFormSourceRows } from './datagrid-source-VktOCbju.js';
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

const POST = async ({ params, locals, request }) => {
  const body = await readJsonBody(request);
  const { formId, fieldName, src } = await resolveGridRequest(params.id, String(body?.fieldName ?? ""), locals);
  const rawValues = body?.values && typeof body.values === "object" ? body.values : {};
  const values = {};
  for (const [k, v] of Object.entries(rawValues)) {
    if (typeof k !== "string" || k.length > 100) continue;
    if (v === null || v === void 0) continue;
    if (Array.isArray(v)) values[k] = v.slice(0, 50).map(String);
    else if (typeof v === "object") continue;
    else values[k] = String(v).slice(0, 500);
  }
  const rows = fetchFormSourceRows(src, values, { formId, fieldName });
  return json({ rows });
};

export { POST };
//# sourceMappingURL=_server.ts-BIpDU__s.js.map

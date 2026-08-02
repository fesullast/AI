import { e as error } from './index-4sqywP0I.js';
import { e as exportFormDefinition } from './backup-Bzu5dRwN.js';
import './utils-BAX50FA_.js';
import 'node:fs';
import 'node:path';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'drizzle-orm/sqlite-core';

const GET = async ({ params, locals }) => {
  if (locals.user?.role !== "admin") error(403, "Forbidden");
  const data = await exportFormDefinition(Number(params.id));
  if (!data) error(404, "フォームが見つかりません");
  const filename = `${data.form.title.replace(/[^\w\-]/g, "_")}.json`;
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-pOq5HssJ.js.map

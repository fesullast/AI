import { e as error, j as json } from './index-4sqywP0I.js';
import { existsSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import './utils-BAX50FA_.js';

const EXPORT_DIRS = ["./data/exports", "./exports"];
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1e3;
const POST = async ({ request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin" && user.role !== "system") {
    const authHeader = request.headers.get("Authorization") ?? "";
    const cronSecret = process.env.CRON_SECRET ?? "";
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      error(403, "Forbidden");
    }
  }
  const now = Date.now();
  let deleted = 0;
  let scanned = 0;
  const checkedDirs = [];
  for (const dir of EXPORT_DIRS) {
    if (!existsSync(dir)) continue;
    checkedDirs.push(dir);
    let names = [];
    try {
      names = readdirSync(dir);
    } catch {
      continue;
    }
    for (const name of names) {
      const full = join(dir, name);
      try {
        const st = statSync(full);
        if (!st.isFile()) continue;
        scanned++;
        if (now - st.mtimeMs > MAX_AGE_MS) {
          unlinkSync(full);
          deleted++;
        }
      } catch {
      }
    }
  }
  return json({
    ok: true,
    deleted,
    scanned,
    checkedDirs,
    note: checkedDirs.length === 0 ? "エクスポート出力ディレクトリが存在しないため削除対象はありません" : void 0
  });
};

export { POST };
//# sourceMappingURL=_server.ts-CYVuqrhL.js.map

import { j as json } from './index-4sqywP0I.js';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import { statfsSync } from 'node:fs';
import { resolve } from 'node:path';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'drizzle-orm/sqlite-core';

const GET = async () => {
  const start = Date.now();
  const checks = {};
  try {
    db.select({ one: sql`1` }).from(users).limit(1).all();
    checks.db = { ok: true };
  } catch (e) {
    checks.db = { ok: false, detail: String(e) };
  }
  const requiredEnv = ["DATABASE_URL", "SESSION_SECRET"];
  const missingEnv = requiredEnv.filter((k) => !process.env[k]);
  checks.env = missingEnv.length === 0 ? { ok: true } : { ok: false, detail: `未設定: ${missingEnv.join(", ")}` };
  try {
    const stat = statfsSync(resolve("."));
    const freeMB = Math.round(stat.bfree * stat.bsize / 1024 / 1024);
    const totalMB = Math.round(stat.blocks * stat.bsize / 1024 / 1024);
    const usePct = Math.round((1 - stat.bfree / stat.blocks) * 100);
    checks.disk = {
      ok: freeMB > 100,
      detail: `空き ${freeMB} MB / ${totalMB} MB (${usePct}% 使用)`
    };
  } catch {
    checks.disk = { ok: true, detail: "取得不可" };
  }
  const allOk = Object.values(checks).every((c) => c.ok);
  const elapsed = Date.now() - start;
  return json(
    {
      status: allOk ? "ok" : "degraded",
      elapsed_ms: elapsed,
      version: process.env.npm_package_version ?? "—",
      node: process.version,
      checks
    },
    { status: allOk ? 200 : 503 }
  );
};

export { GET };
//# sourceMappingURL=_server.ts-D2Rw7nsO.js.map

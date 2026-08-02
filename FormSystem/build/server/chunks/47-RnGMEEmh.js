import { g as getDb } from './index-CiCsy5kU.js';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const load = async () => {
  const db = getDb();
  const migrationsDir = join(process.cwd(), "drizzle", "migrations");
  let migrationFiles = [];
  if (existsSync(migrationsDir)) {
    migrationFiles = readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();
  }
  let appliedMigrations = [];
  try {
    const rows = db.$client.prepare(
      `SELECT hash FROM __drizzle_migrations ORDER BY created_at`
    ).all();
    appliedMigrations = rows.map((r) => r.hash);
  } catch {
  }
  try {
    const rows = db.$client.prepare(
      `SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%migrat%'`
    ).all();
    const tableNames = rows.map((r) => r.name);
    return { migrationFiles, appliedMigrations, migrationTableNames: tableNames };
  } catch {
    return { migrationFiles, appliedMigrations, migrationTableNames: [] };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 47;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CJXna9aF.js')).default;
const server_id = "src/routes/(admin)/settings/db-migrate/+page.server.ts";
const imports = ["_app/immutable/nodes/47.rvlrnsge.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=47-RnGMEEmh.js.map

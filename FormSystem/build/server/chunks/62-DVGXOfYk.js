import { f as fail, e as error } from './index-4sqywP0I.js';
import { d as db, y as externalDbConnections } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (!locals.user) error(401);
  const connections = await db.select({
    id: externalDbConnections.id,
    name: externalDbConnections.name,
    dbType: externalDbConnections.dbType,
    host: externalDbConnections.host,
    port: externalDbConnections.port,
    database: externalDbConnections.database,
    username: externalDbConnections.username,
    category: externalDbConnections.category,
    description: externalDbConnections.description,
    createdAt: externalDbConnections.createdAt
  }).from(externalDbConnections).all();
  return { connections };
};
const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "認証が必要です" });
    const fd = await request.formData();
    const name = String(fd.get("name") ?? "").trim();
    const dbType = String(fd.get("dbType") ?? "");
    const host = String(fd.get("host") ?? "").trim() || null;
    const port = fd.get("port") ? Number(fd.get("port")) : null;
    const database = String(fd.get("database") ?? "").trim();
    const username = String(fd.get("username") ?? "").trim() || null;
    const password = String(fd.get("password") ?? "").trim() || null;
    const category = String(fd.get("category") ?? "").trim() || null;
    const description = String(fd.get("description") ?? "").trim() || null;
    if (!name || !database) {
      return fail(400, { error: "名前とデータベース名は必須です" });
    }
    await db.insert(externalDbConnections).values({
      name,
      dbType,
      host,
      port,
      database,
      username,
      password,
      category,
      description
    });
    return { success: true };
  },
  update: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "認証が必要です" });
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    const name = String(fd.get("name") ?? "").trim();
    const dbType = String(fd.get("dbType") ?? "");
    const host = String(fd.get("host") ?? "").trim() || null;
    const port = fd.get("port") ? Number(fd.get("port")) : null;
    const database = String(fd.get("database") ?? "").trim();
    const username = String(fd.get("username") ?? "").trim() || null;
    const password = String(fd.get("password") ?? "") || null;
    const category = String(fd.get("category") ?? "").trim() || null;
    const description = String(fd.get("description") ?? "").trim() || null;
    if (!name || !database) {
      return fail(400, { error: "名前とデータベース名は必須です" });
    }
    await db.update(externalDbConnections).set({ name, dbType, host, port, database, username, password, category, description }).where(eq(externalDbConnections.id, id));
    return { success: true };
  },
  delete: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "認証が必要です" });
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    await db.delete(externalDbConnections).where(eq(externalDbConnections.id, id));
    return { success: true };
  },
  test: async ({ request, locals }) => {
    if (!locals.user) return fail(401, { error: "認証が必要です" });
    const fd = await request.formData();
    const id = Number(fd.get("id"));
    const conn = await db.select().from(externalDbConnections).where(eq(externalDbConnections.id, id)).get();
    if (!conn) return fail(404, { error: "接続が見つかりません" });
    try {
      if (conn.dbType === "mysql") {
        const mysql = await import('mysql2/promise');
        const connection = await mysql.createConnection({
          host: conn.host ?? "localhost",
          port: conn.port ?? 3306,
          database: conn.database,
          user: conn.username ?? void 0,
          password: conn.password ?? void 0,
          connectTimeout: 5e3
        });
        await connection.query("SELECT 1");
        await connection.end();
      } else if (conn.dbType === "postgresql") {
        const { Client } = await import('pg');
        const client = new Client({
          host: conn.host ?? "localhost",
          port: conn.port ?? 5432,
          database: conn.database,
          user: conn.username ?? void 0,
          password: conn.password ?? void 0,
          connectionTimeoutMillis: 5e3
        });
        await client.connect();
        await client.query("SELECT 1");
        await client.end();
      } else if (conn.dbType === "sqlite") {
        const { default: Database } = await import('better-sqlite3');
        const db2 = new Database(conn.database, { readonly: true });
        db2.prepare("SELECT 1").get();
        db2.close();
      }
      return { testOk: true, testMsg: "接続成功" };
    } catch (e) {
      return fail(500, { testOk: false, testMsg: String(e) });
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 62;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CivR_YMy.js')).default;
const server_id = "src/routes/(admin)/external-db/+page.server.ts";
const imports = ["_app/immutable/nodes/62.DEnheV1y.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/Bud7vpF1.js","_app/immutable/chunks/BnahaHBF.js"];
const stylesheets = ["_app/immutable/assets/62.DScWuarB.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=62-DVGXOfYk.js.map

import { e as error, f as fail } from './index-4sqywP0I.js';
import { randomBytes, createHash } from 'node:crypto';
import { d as db, z as apiKeys } from './index-CiCsy5kU.js';
import { eq, desc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (locals.user?.role !== "admin") error(403, "Forbidden");
  const keys = db.select({
    id: apiKeys.id,
    name: apiKeys.name,
    scopes: apiKeys.scopes,
    isActive: apiKeys.isActive,
    lastUsedAt: apiKeys.lastUsedAt,
    createdAt: apiKeys.createdAt
  }).from(apiKeys).where(eq(apiKeys.isActive, true)).orderBy(desc(apiKeys.createdAt)).all();
  return { keys };
};
const actions = {
  /**
   * create: 新しい APIキーを作成する。
   * 生成直後のみ平文キーを返す（以降は取得不可）。
   */
  create: async ({ request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "Forbidden");
    const data = await request.formData();
    const name = String(data.get("name") ?? "").trim();
    const scopes = data.getAll("scopes").map(String).filter(Boolean);
    if (!name) return fail(400, { error: "キー名は必須です" });
    if (scopes.length === 0) return fail(400, { error: "スコープを1つ以上選択してください" });
    const rawKey = randomBytes(32).toString("hex");
    const keyHash = createHash("sha256").update(rawKey).digest("hex");
    await db.insert(apiKeys).values({
      name,
      keyHash,
      scopes,
      isActive: true,
      createdBy: locals.user.id
    });
    return { created: true, rawKey, name };
  },
  /**
   * delete: APIキーを論理削除（isActive=false）する。
   */
  delete: async ({ request, locals }) => {
    if (locals.user?.role !== "admin") error(403, "Forbidden");
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!Number.isInteger(id) || id <= 0) {
      return fail(400, { error: "不正なIDです" });
    }
    await db.update(apiKeys).set({ isActive: false }).where(eq(apiKeys.id, id));
    return { deleted: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 63;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B4FUacaM.js')).default;
const server_id = "src/routes/(admin)/api-keys/+page.server.ts";
const imports = ["_app/immutable/nodes/63.e6rEcnM8.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/63.qCupA2Ar.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=63-BvuE5_fh.js.map

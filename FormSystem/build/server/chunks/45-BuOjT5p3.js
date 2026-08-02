import { f as formDefinitions, a as formEntries, u as users, g as getDb } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import { existsSync, statSync } from 'node:fs';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async () => {
  const db = getDb();
  const checks = [];
  try {
    const r = await db.select({ c: sql`count(*)` }).from(formDefinitions);
    checks.push({ id: "db", label: "データベース接続", status: "ok", detail: `フォーム ${r[0]?.c ?? 0}件 取得成功` });
  } catch (e) {
    checks.push({ id: "db", label: "データベース接続", status: "error", detail: String(e) });
  }
  const dbPath = process.env.DATABASE_URL ?? "./data/app.db";
  if (existsSync(dbPath)) {
    const size = statSync(dbPath).size;
    const mb = (size / 1024 / 1024).toFixed(1);
    checks.push({
      id: "db_size",
      label: "DBファイルサイズ",
      status: size > 500 * 1024 * 1024 ? "warn" : "ok",
      detail: `${mb} MB (${dbPath})`
    });
  } else {
    checks.push({ id: "db_size", label: "DBファイルサイズ", status: "warn", detail: "DBファイルが見つかりません" });
  }
  const smtpHost = process.env.SMTP_HOST ?? "";
  checks.push({
    id: "smtp",
    label: "SMTP設定",
    status: smtpHost ? "ok" : "warn",
    detail: smtpHost ? `${smtpHost}:${process.env.SMTP_PORT ?? 587}` : "未設定（メール送信不可）"
  });
  const [entryCount, userCount] = await Promise.all([
    db.select({ c: sql`count(*)` }).from(formEntries),
    db.select({ c: sql`count(*)` }).from(users)
  ]);
  checks.push({ id: "entries", label: "回答データ数", status: "ok", detail: `${entryCount[0]?.c ?? 0}件` });
  checks.push({ id: "users", label: "ユーザー数", status: "ok", detail: `${userCount[0]?.c ?? 0}名` });
  const nodeVersion = process.version;
  const major = parseInt(nodeVersion.replace("v", "").split(".")[0]);
  checks.push({
    id: "node",
    label: "Node.jsバージョン",
    status: major >= 18 ? "ok" : "warn",
    detail: nodeVersion
  });
  const mem = process.memoryUsage();
  const heapMb = (mem.heapUsed / 1024 / 1024).toFixed(1);
  const rssMb = (mem.rss / 1024 / 1024).toFixed(1);
  checks.push({
    id: "memory",
    label: "メモリ使用量",
    status: mem.heapUsed > 400 * 1024 * 1024 ? "warn" : "ok",
    detail: `Heap: ${heapMb}MB / RSS: ${rssMb}MB`
  });
  const okCount = checks.filter((c) => c.status === "ok").length;
  const warnCount = checks.filter((c) => c.status === "warn").length;
  const errCount = checks.filter((c) => c.status === "error").length;
  return { checks, okCount, warnCount, errCount };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 45;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CKxSi5c5.js')).default;
const server_id = "src/routes/(admin)/settings/health/+page.server.ts";
const imports = ["_app/immutable/nodes/45.Bu6QZ2QQ.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=45-BuOjT5p3.js.map

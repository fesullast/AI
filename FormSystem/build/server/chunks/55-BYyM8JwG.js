import { f as fail, e as error } from './index-4sqywP0I.js';
import { sql } from 'drizzle-orm';
import { d as db } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const DEFINED_JOBS = [
  {
    id: "auto-archive",
    name: "自動アーカイブ",
    description: "autoArchiveDays 設定に基づき古い回答をアーカイブ状態に移行",
    endpoint: "/api/cron/auto-archive",
    method: "POST",
    schedule: "0 2 * * *"
  },
  {
    id: "export-cleanup",
    name: "エクスポートファイル削除",
    description: "一時エクスポートファイルを削除（7日以上経過したもの）",
    endpoint: "/api/cron/export-cleanup",
    method: "POST",
    schedule: "0 3 * * *"
  },
  {
    id: "scheduled-exports",
    name: "定期エクスポート送信",
    description: "有効な定期エクスポート設定に基づき回答CSVを宛先メールへ送信",
    endpoint: "/api/cron/scheduled-exports",
    method: "POST",
    schedule: "0 8 * * *"
  },
  {
    id: "health-check",
    name: "ヘルスチェック",
    description: "システムおよびフォームの稼働状況をチェック",
    endpoint: "/api/health",
    method: "GET",
    schedule: "*/5 * * * *"
  }
];
const load = async ({ locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin") error(403, "Forbidden");
  let logs = [];
  try {
    logs = db.all(
      sql.raw(`SELECT job_id, ran_at, status, result FROM job_logs ORDER BY ran_at DESC LIMIT 100`)
    );
  } catch {
  }
  return { jobs: DEFINED_JOBS, logs };
};
const actions = {
  run: async ({ request, locals, fetch }) => {
    const user = locals.user;
    if (!user || user.role !== "admin") return fail(403, { error: "Forbidden" });
    const data = await request.formData();
    const jobId = String(data.get("jobId") ?? "");
    const job = DEFINED_JOBS.find((j) => j.id === jobId);
    if (!job) return fail(400, { error: "不明なジョブIDです" });
    const startedAt = (/* @__PURE__ */ new Date()).toISOString();
    let status = "ok";
    let result = "";
    try {
      const res = await fetch(job.endpoint, { method: job.method });
      const body = await res.json().catch(() => ({}));
      status = res.ok ? "ok" : "error";
      result = JSON.stringify(body).slice(0, 500);
    } catch (e) {
      status = "error";
      result = String(e?.message ?? e).slice(0, 500);
    }
    try {
      db.run(sql.raw(
        `INSERT INTO job_logs (job_id, ran_at, status, result) VALUES ('${jobId}', '${startedAt}', '${status}', '${result.replace(/'/g, "''")}')`
      ));
    } catch {
    }
    return { success: true, jobId, status, result };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 55;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BemhRhPw.js')).default;
const server_id = "src/routes/(admin)/settings/scheduled-jobs/+page.server.ts";
const imports = ["_app/immutable/nodes/55.JceCNbYJ.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=55-BYyM8JwG.js.map

import { d as db, m as auditLogs } from './index-CiCsy5kU.js';
import { desc, sql } from 'drizzle-orm';

async function writeAuditLog(params) {
  try {
    await db.insert(auditLogs).values({
      userId: params.userId ?? null,
      action: params.action,
      targetType: params.targetType ?? null,
      targetId: params.targetId ?? null,
      detail: params.detail ? JSON.stringify(params.detail) : null,
      ipAddress: params.ipAddress ?? null
    });
  } catch (err) {
    console.error("[Audit] ログ記録失敗:", err);
  }
}
async function listAuditLogs(opts) {
  const limit = Math.min(opts.size, 100);
  const offset = ((opts.page ?? 1) - 1) * limit;
  const rows = await db.query.auditLogs.findMany({
    orderBy: [desc(auditLogs.createdAt)],
    limit,
    offset,
    with: { user: { columns: { username: true } } }
  });
  const [{ total }] = await db.select({ total: sql`cast(count(*) as integer)` }).from(auditLogs);
  return {
    total,
    page: opts.page ?? 1,
    items: rows.map((r) => ({
      ...r,
      username: r.user?.username ?? "（削除済み）",
      detail: r.detail ? JSON.parse(r.detail) : null
    }))
  };
}

export { listAuditLogs as l, writeAuditLog as w };
//# sourceMappingURL=audit-CDxWUyzR.js.map

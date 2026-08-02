import { f as formDefinitions, a as formEntries, D as slaSettings, g as getDb } from './index-CiCsy5kU.js';
import { and, eq, lt } from 'drizzle-orm';
import { s as sendMail } from './notification-B9eGA6_R.js';

async function getSlaSettings(formId) {
  const db = getDb();
  const rows = await db.select().from(slaSettings).where(eq(slaSettings.formId, formId));
  return rows[0] ?? null;
}
async function upsertSlaSettings(formId, settings) {
  const db = getDb();
  const existing = await getSlaSettings(formId);
  if (existing) {
    await db.update(slaSettings).set({ ...settings, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(slaSettings.formId, formId));
  } else {
    await db.insert(slaSettings).values({ formId, ...settings });
  }
}
async function checkSlaViolations() {
  const db = getDb();
  const allSla = await db.select().from(slaSettings);
  let checked = 0;
  let violations = 0;
  let notified = 0;
  for (const sla of allSla) {
    const threshold = /* @__PURE__ */ new Date();
    threshold.setMinutes(threshold.getMinutes() - sla.responseMinutes);
    const targets = await db.select({
      id: formEntries.id,
      submittedAt: formEntries.submittedAt,
      formId: formEntries.formId
    }).from(formEntries).where(
      and(
        eq(formEntries.formId, sla.formId),
        eq(formEntries.status, "new")
      )
    );
    checked += targets.length;
    const violating = targets.filter(
      (e) => e.submittedAt != null && new Date(e.submittedAt) < threshold
    );
    violations += violating.length;
    if (violating.length > 0 && sla.alertEmails.length > 0) {
      const form = await db.select({ title: formDefinitions.title }).from(formDefinitions).where(eq(formDefinitions.id, sla.formId));
      const formTitle = form[0]?.title ?? `フォームID:${sla.formId}`;
      for (const email of sla.alertEmails) {
        try {
          await sendMail({
            to: [email],
            subject: `[SLAアラート] "${formTitle}" に未対応回答があります`,
            text: `SLA（${sla.responseMinutes}分以内対応）を超過した未対応の回答が ${violating.length} 件あります。

管理画面で確認してください。`
          });
          notified++;
        } catch (e) {
          console.error("[SLA] アラートメール送信失敗:", e);
        }
      }
    }
  }
  return { checked, violations, notified };
}
async function checkEscalations() {
  const db = getDb();
  const forms = await db.select({ id: formDefinitions.id, title: formDefinitions.title, definitionJson: formDefinitions.definitionJson }).from(formDefinitions);
  const now = /* @__PURE__ */ new Date();
  let checked = 0;
  let escalated = 0;
  let notified = 0;
  for (const form of forms) {
    const def = form.definitionJson;
    const escalation = def?.escalation;
    if (!escalation?.thresholdMinutes || !escalation.notifyEmails?.length) continue;
    checked++;
    const threshold = new Date(now.getTime() - escalation.thresholdMinutes * 60 * 1e3);
    const overdueEntries = await db.select({ id: formEntries.id }).from(formEntries).where(and(
      eq(formEntries.formId, form.id),
      eq(formEntries.status, "pending_approval"),
      lt(formEntries.submittedAt, threshold.toISOString())
    ));
    if (overdueEntries.length === 0) continue;
    escalated++;
    for (const email of escalation.notifyEmails) {
      try {
        await sendMail({
          to: [email],
          subject: `[エスカレーション] "${form.title}" に期限超過の承認待ちがあります`,
          text: escalation.messageTemplate ? escalation.messageTemplate.replace("{{count}}", String(overdueEntries.length)).replace("{{form}}", form.title ?? "") : `「${form.title}」に${escalation.thresholdMinutes}分以上未承認の回答が${overdueEntries.length}件あります。`
        });
        notified++;
      } catch {
      }
    }
  }
  return { checked, escalated, notified };
}
async function getSlaDashboardData(formId) {
  const db = getDb();
  const sla = await getSlaSettings(formId);
  if (!sla) return null;
  const threshold = /* @__PURE__ */ new Date();
  threshold.setMinutes(threshold.getMinutes() - sla.responseMinutes);
  const entries = await db.select({
    id: formEntries.id,
    status: formEntries.status,
    submittedAt: formEntries.submittedAt
  }).from(formEntries).where(eq(formEntries.formId, formId));
  const total = entries.length;
  const pending = entries.filter((e) => e.status === "new").length;
  const violated = entries.filter(
    (e) => e.status === "new" && new Date(e.submittedAt) < threshold
  ).length;
  const compliant = total - violated;
  return {
    sla,
    total,
    pending,
    violated,
    compliant,
    slaRate: total > 0 ? Math.round((total - violated) / total * 100) : 100
  };
}

export { checkEscalations as a, checkSlaViolations as c, getSlaDashboardData as g, upsertSlaSettings as u };
//# sourceMappingURL=sla-CHH3tMDj.js.map

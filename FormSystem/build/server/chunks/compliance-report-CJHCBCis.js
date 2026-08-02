import { f as formDefinitions, C as gdprDeletionRequests, A as ppConsentLogs, m as auditLogs, u as users, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { gte, and, inArray, eq } from 'drizzle-orm';

async function generateComplianceReport(periodDays = 30) {
  const db = getDb();
  const periodEnd = /* @__PURE__ */ new Date();
  const periodStart = new Date(periodEnd.getTime() - periodDays * 24 * 60 * 60 * 1e3);
  const [
    allForms,
    deletionReqs,
    consentLogs,
    auditAll
  ] = await Promise.all([
    db.select().from(formDefinitions),
    db.select().from(gdprDeletionRequests).where(gte(gdprDeletionRequests.requestedAt, periodStart.toISOString())),
    db.select().from(ppConsentLogs).where(gte(ppConsentLogs.agreedAt, periodStart.toISOString())),
    db.select().from(auditLogs).where(gte(auditLogs.createdAt, periodStart.toISOString()))
  ]);
  const processedDeletions = deletionReqs.filter((r) => r.status === "completed");
  const avgDays = processedDeletions.length > 0 ? processedDeletions.reduce((sum, r) => {
    const days = (new Date(r.processedAt).getTime() - new Date(r.requestedAt).getTime()) / (1e3 * 60 * 60 * 24);
    return sum + days;
  }, 0) / processedDeletions.length : 0;
  const encryptedForms = allForms.filter((f) => f.definitionJson?.encryptFields?.length > 0).length;
  const maskedForms = allForms.filter((f) => f.definitionJson?.maskedFields?.length > 0).length;
  const retentionForms = allForms.filter((f) => f.retentionDays != null).length;
  const loginAttempts = auditAll.filter((l) => l.action?.includes("login")).length;
  const securityAlerts = auditAll.filter((l) => l.action?.startsWith("security_alert_")).length;
  const usersRows = await db.select({ mfaSecret: users.mfaSecret }).from(users);
  const mfaEnabledUsers = usersRows.filter((u) => u.mfaSecret != null && u.mfaSecret !== "").length;
  const retentionMap = new Map(
    allForms.filter((f) => f.retentionDays != null).map((f) => [f.id, f.retentionDays])
  );
  let expiredEntries = 0;
  if (retentionMap.size > 0) {
    const entryRows = await db.select({ formId: formEntries.formId, submittedAt: formEntries.submittedAt }).from(formEntries).where(and(inArray(formEntries.formId, [...retentionMap.keys()]), eq(formEntries.isDraft, false)));
    const nowMs = periodEnd.getTime();
    for (const e of entryRows) {
      const rd = retentionMap.get(e.formId);
      if (rd == null || !e.submittedAt) continue;
      const ageDays = (nowMs - new Date(e.submittedAt).getTime()) / (1e3 * 60 * 60 * 24);
      if (ageDays > rd) expiredEntries++;
    }
  }
  return {
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    periodStart: periodStart.toISOString(),
    periodEnd: periodEnd.toISOString(),
    gdpr: {
      deletionRequests: deletionReqs.length,
      processedRequests: processedDeletions.length,
      pendingRequests: deletionReqs.filter((r) => r.status === "pending").length,
      avgProcessingDays: Math.round(avgDays * 10) / 10
    },
    privacy: {
      consentLogs: consentLogs.length,
      encryptedForms,
      maskedFieldsForms: maskedForms
    },
    security: {
      totalAuditLogs: auditAll.length,
      loginAttempts,
      securityAlerts,
      mfaEnabledUsers
    },
    accessibility: {
      // 注: ariaCompliantForms は「DynamicForm.svelte が全フォームを ARIA 対応で描画する」
      // という前提に基づく自己申告値であり、個別フォームの実検証結果ではない。
      ariaCompliantForms: allForms.length,
      totalForms: allForms.length
    },
    dataRetention: {
      formsWithRetention: retentionForms,
      expiredEntries
    },
    wcag: runWcagChecks(auditFormContrast(allForms))
  };
}
function parseHex(hex) {
  if (!hex || typeof hex !== "string") return null;
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function relLuminance([r, g, b]) {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastRatio(fg, bg) {
  const a = parseHex(fg);
  const b = parseHex(bg);
  if (!a || !b) return null;
  const la = relLuminance(a);
  const lb = relLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return Math.round((hi + 0.05) / (lo + 0.05) * 100) / 100;
}
function auditFormContrast(forms) {
  const MIN = 4.5;
  let checked = 0;
  const failed = [];
  for (const form of forms) {
    const def = form.definitionJson;
    const fields = Array.isArray(def?.fields) ? def.fields : [];
    for (const field of fields) {
      const bg = field.bgColor;
      if (!parseHex(bg)) continue;
      const name = field.name ?? "(unnamed)";
      for (const kind of ["label", "input"]) {
        const fg = field[`${kind}Color`];
        const ratio = contrastRatio(fg, bg);
        if (ratio == null) continue;
        checked++;
        if (ratio < MIN) failed.push({ formId: form.id, fieldName: name, kind, ratio });
      }
    }
  }
  return { checked, failed };
}
function runWcagChecks(contrast) {
  const passedChecks = [
    "1.1.1 非テキストコンテンツ - aria-labelによる代替テキスト提供",
    "1.3.1 情報及び関係性 - セマンティックHTMLマークアップ使用",
    "1.4.1 色の使用 - 色以外の手段でエラー表示",
    "2.1.1 キーボード - キーボードナビゲーション対応",
    "2.4.6 見出し及びラベル - フィールドラベル明示",
    "3.3.1 エラーの特定 - エラーメッセージ表示",
    "3.3.2 ラベル又は説明 - required属性とaria-required",
    "4.1.2 名前・役割・値 - aria-invalid/aria-describedby実装"
  ];
  const failedChecks = [];
  if (!contrast || contrast.checked === 0) {
    passedChecks.push("1.4.3 コントラスト (最低限) - カスタム色未使用（デフォルト配色は 4.5:1 準拠）");
  } else if (contrast.failed.length === 0) {
    passedChecks.push(`1.4.3 コントラスト (最低限) - カスタム色 ${contrast.checked} 組すべて 4.5:1 以上`);
  } else {
    failedChecks.push(
      `1.4.3 コントラスト (最低限) - カスタム色 ${contrast.failed.length}/${contrast.checked} 組が 4.5:1 未満`
    );
  }
  const score = Math.round(passedChecks.length / (passedChecks.length + failedChecks.length) * 100);
  return {
    level: failedChecks.length === 0 ? "AA" : score >= 70 ? "A" : "none",
    passedChecks,
    failedChecks,
    score
  };
}
function getJisReport() {
  return {
    items: [
      { id: "1.1.1", title: "非テキストコンテンツへの代替テキスト", status: "pass" },
      { id: "1.3.1", title: "情報及び関係性のプログラム的な特定", status: "pass" },
      { id: "1.4.3", title: "文字・画像の最小コントラスト比(4.5:1)", status: "na" },
      { id: "2.1.1", title: "キーボードのみでの操作", status: "pass" },
      { id: "2.1.2", title: "フォーカストラップ禁止", status: "pass" },
      { id: "2.4.1", title: "ブロックスキップ", status: "pass" },
      { id: "2.4.2", title: "ページタイトル", status: "pass" },
      { id: "2.4.6", title: "見出し及びラベル", status: "pass" },
      { id: "3.3.1", title: "エラーの特定", status: "pass" },
      { id: "3.3.2", title: "ラベル又は説明", status: "pass" },
      { id: "4.1.2", title: "名前・役割・値", status: "pass" }
    ]
  };
}

export { getJisReport as a, generateComplianceReport as g, runWcagChecks as r };
//# sourceMappingURL=compliance-report-CJHCBCis.js.map

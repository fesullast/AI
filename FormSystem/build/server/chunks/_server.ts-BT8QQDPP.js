import { e as error, j as json } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { s as sortedFields, i as isDisplayOnlyField } from './form2-bhg5kxdo.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const GET = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const issues = [];
  const fields = sortedFields(form.definitionJson);
  const def = form.definitionJson;
  if (!form.title || form.title.trim().length < 2) {
    issues.push({ severity: "warning", code: "FORM_NO_TITLE", message: "フォームタイトルが短すぎます（2文字以上推奨）" });
  }
  if (!def.description) {
    issues.push({ severity: "info", code: "FORM_NO_DESC", message: "フォームの説明文が設定されていません" });
  }
  if (!def.thankYouText && !def.thankYouHtml) {
    issues.push({ severity: "info", code: "FORM_NO_THANKYOU", message: "完了メッセージが未設定です（デフォルトメッセージが表示されます）" });
  }
  const inputFields = fields.filter((f) => !isDisplayOnlyField(f));
  if (inputFields.length === 0) {
    issues.push({ severity: "error", code: "FORM_NO_INPUT_FIELDS", message: "入力フィールドが1つもありません" });
  }
  const fieldNames = /* @__PURE__ */ new Set();
  for (const f of fields) {
    if (fieldNames.has(f.name)) {
      issues.push({ severity: "error", code: "FIELD_DUPLICATE_NAME", message: `フィールド名「${f.name}」が重複しています`, field: f.name });
    }
    fieldNames.add(f.name);
    if (!f.label || f.label.trim() === "") {
      issues.push({ severity: "warning", code: "FIELD_NO_LABEL", message: `フィールド「${f.name}」のラベルが未設定です`, field: f.name });
    }
    if (["radio", "checkbox", "select", "card_radio", "card_checkbox", "segmented"].includes(f.type)) {
      const opts = f.options ?? [];
      if (opts.length === 0) {
        issues.push({ severity: "error", code: "FIELD_NO_OPTIONS", message: `選択肢フィールド「${f.label ?? f.name}」に選択肢が設定されていません`, field: f.name });
      }
      if (opts.length === 1) {
        issues.push({ severity: "warning", code: "FIELD_SINGLE_OPTION", message: `「${f.label ?? f.name}」の選択肢が1つしかありません`, field: f.name });
      }
    }
    if (f.type === "formula" && f.formula) {
      const expr = f.formula;
      const refs = expr.match(/\$\{(\w+)\}/g)?.map((m) => m.slice(2, -1)) ?? [];
      for (const ref of refs) {
        if (!fieldNames.has(ref) && !fields.some((ff) => ff.name === ref)) {
          issues.push({ severity: "warning", code: "FORMULA_UNDEFINED_REF", message: `数式「${f.label}」が未定義フィールド「${ref}」を参照しています`, field: f.name });
        }
      }
    }
    const cv = f.condVisible;
    if (cv?.field && !fields.some((ff) => ff.name === cv.field)) {
      issues.push({ severity: "warning", code: "COND_VISIBLE_UNDEFINED_REF", message: `「${f.label ?? f.name}」の表示条件が未定義フィールド「${cv.field}」を参照しています`, field: f.name });
    }
    if (f.type === "text" && (f.name.toLowerCase().includes("email") || f.label?.includes("メール"))) {
      issues.push({ severity: "info", code: "EMAIL_USE_EMAIL_TYPE", message: `「${f.label ?? f.name}」はメール入力型（email_input）の使用を推奨します`, field: f.name });
    }
  }
  const hasEmail = inputFields.some((f) => f.type === "email_input" || f.name.includes("email"));
  if (!hasEmail && inputFields.length > 3) {
    issues.push({ severity: "info", code: "NO_EMAIL_FIELD", message: "メールアドレスフィールドがありません。自動返信メールが送れない場合があります" });
  }
  const errorCount = issues.filter((i) => i.severity === "error").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;
  const infoCount = issues.filter((i) => i.severity === "info").length;
  return json({
    formId,
    title: form.title,
    score: Math.max(0, 100 - errorCount * 20 - warningCount * 5 - infoCount),
    summary: { errors: errorCount, warnings: warningCount, info: infoCount, total: issues.length },
    issues,
    lintedAt: (/* @__PURE__ */ new Date()).toISOString()
  });
};

export { GET };
//# sourceMappingURL=_server.ts-BT8QQDPP.js.map

import { e as error, j as json } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions, a as formEntries, u as users } from './index-CiCsy5kU.js';
import { sql } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const EXPECTED_TABLES = [
  "users",
  "categories",
  "form_definitions",
  "form_entries",
  "notification_templates",
  "conversion_sets",
  "computed_formulas",
  "role_permissions",
  "category_access",
  "sql_queries",
  "system_settings",
  "external_db_connections",
  "form_reactions"
];
const GET = async ({ locals }) => {
  if (locals.user?.role !== "admin") error(403, "管理者のみ");
  const issues = [];
  const stats = {};
  const existingRows = db.all(sql`SELECT name FROM sqlite_master WHERE type='table'`);
  const existing = new Set(existingRows.map((r) => r.name));
  const missingTables = EXPECTED_TABLES.filter((t) => !existing.has(t));
  stats.missingTables = missingTables.length;
  if (missingTables.length > 0) {
    issues.push(`未作成のテーブル ${missingTables.length} 件: ${missingTables.join(", ")}（マイグレーション不整合の可能性）`);
  }
  const orphanEntries = db.all(sql`
    SELECT fe.id, fe.form_id
    FROM form_entries fe
    LEFT JOIN form_definitions fd ON fe.form_id = fd.id
    WHERE fd.id IS NULL
  `);
  stats.orphanEntries = orphanEntries.length;
  if (orphanEntries.length > 0) {
    issues.push(`孤立したエントリ ${orphanEntries.length} 件（削除済みフォームのデータ）`);
  }
  const inactiveOwnerForms = db.all(sql`
    SELECT fd.id, fd.title
    FROM form_definitions fd
    LEFT JOIN users u ON fd.created_by = u.id
    WHERE u.id IS NULL OR u.is_active = 0
  `);
  stats.inactiveOwnerForms = inactiveOwnerForms.length;
  if (inactiveOwnerForms.length > 0) {
    issues.push(`無効ユーザーが所有するフォーム ${inactiveOwnerForms.length} 件`);
  }
  const invalidCategoryForms = db.all(sql`
    SELECT fd.id, fd.title, fd.category_id
    FROM form_definitions fd
    WHERE fd.category_id IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM categories c WHERE c.id = fd.category_id)
  `);
  stats.invalidCategoryForms = invalidCategoryForms.length;
  if (invalidCategoryForms.length > 0) {
    issues.push(`存在しないカテゴリを参照するフォーム ${invalidCategoryForms.length} 件`);
  }
  const emptyDefForms = db.all(sql`
    SELECT id, title FROM form_definitions
    WHERE definition_json IS NULL OR definition_json = '' OR definition_json = '{}'
  `);
  stats.emptyDefForms = emptyDefForms.length;
  if (emptyDefForms.length > 0) {
    issues.push(`定義JSONが空のフォーム ${emptyDefForms.length} 件`);
  }
  const invalidPeriodForms = db.all(sql`
    SELECT id, title FROM form_definitions
    WHERE publish_start IS NOT NULL AND publish_end IS NOT NULL
      AND publish_end < publish_start
  `);
  stats.invalidPeriodForms = invalidPeriodForms.length;
  if (invalidPeriodForms.length > 0) {
    issues.push(`公開期間が不正（終了 < 開始）のフォーム ${invalidPeriodForms.length} 件`);
  }
  const [{ total: totalForms }] = db.select({ total: sql`count(*)` }).from(formDefinitions).all();
  const [{ total: totalEntries }] = db.select({ total: sql`count(*)` }).from(formEntries).all();
  const [{ total: totalUsers }] = db.select({ total: sql`count(*)` }).from(users).all();
  return json({
    ok: issues.length === 0,
    issues,
    stats: {
      ...stats,
      totalForms,
      totalEntries,
      totalUsers
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-i0lnuOtM.js.map

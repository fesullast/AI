/**
 * @file src/lib/server/db/schema.ts
 *
 * Drizzle ORM スキーマ定義
 * DB     : SQLite (better-sqlite3)
 * テーブル: users / categories / form_definitions / form_entries / notification_templates
 *
 * NOTE: text({ mode: 'json' }) は drizzle-orm 0.30 以上で利用可能です。
 *       Drizzle が JSON.stringify / JSON.parse を自動処理します。
 */

import { sqliteTable, text, integer, unique } from 'drizzle-orm/sqlite-core';
import { relations, sql } from 'drizzle-orm';
import type { FormDefinition, EntryData, EmailExtra, SlackExtra } from '../../types/form';

// ─────────────────────────────────────────────────────────────────
// users
// ─────────────────────────────────────────────────────────────────

export const users = sqliteTable('users', {
  /** 主キー: crypto.randomUUID() で生成 */
  id: text('id').primaryKey(),

  /** ログインID（一意） */
  username: text('username').notNull().unique(),

  /** メールアドレス（通知・連絡用）*/
  email: text('email'),

  /** Argon2id / bcrypt ハッシュ。平文・可逆暗号は絶対に格納しない */
  passwordHash: text('password_hash').notNull(),

  /** ロール: 'admin' = 管理者 / 'input' = 入力者 */
  role: text('role', { enum: ['admin', 'input'] }).notNull().default('input'),

  /** アカウント有効フラグ（false = 論理削除） */
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),

  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),

  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),
});

// ─────────────────────────────────────────────────────────────────
// categories
// ─────────────────────────────────────────────────────────────────

export const categories = sqliteTable('categories', {
  id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),

  /** カテゴリ名（例: "申請系", "調査系"）*/
  name: text('name').notNull(),

  /**
   * 表示色（CSS 16進カラーコード）
   * 画面上でフォームをカテゴリ別に色分けする用途
   * デフォルト: indigo (#6366f1)
   */
  color: text('color').default('#6366f1'),

  /** 表示順（昇順）*/
  sortOrder: integer('sort_order').default(0),

  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),
});

// ─────────────────────────────────────────────────────────────────
// form_definitions
// ─────────────────────────────────────────────────────────────────

export const formDefinitions = sqliteTable('form_definitions', {
  id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),

  /** フォーム名（管理画面・入力ページ上部に表示）*/
  title: text('title').notNull(),

  /** フォームの説明文（入力ページに表示）*/
  description: text('description'),

  /** カテゴリ（カテゴリ削除時は NULL に）*/
  categoryId: integer('category_id').references(() => categories.id, {
    onDelete: 'set null',
  }),

  /**
   * フォーム項目定義 JSON
   * 型: FormDefinition（src/lib/types/form.ts 参照）
   * 構造: { fields: FormField[] }
   */
  definitionJson: text('definition_json', { mode: 'json' })
    .$type<FormDefinition>()
    .notNull(),

  /** 公開状態: 'draft' = 下書き / 'published' = 公開中 */
  status: text('status', { enum: ['draft', 'published'] })
    .notNull()
    .default('draft'),

  /** 作成ユーザ（管理者ロールのみ）*/
  createdBy: text('created_by')
    .notNull()
    .references(() => users.id),

  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),

  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),
});

// ─────────────────────────────────────────────────────────────────
// form_entries
// ─────────────────────────────────────────────────────────────────

export const formEntries = sqliteTable('form_entries', {
  /** 受付番号として利用可能な連番 */
  id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),

  /** どのフォームへの入力か（フォーム削除時はエントリも削除）*/
  formId: integer('form_id')
    .notNull()
    .references(() => formDefinitions.id, { onDelete: 'cascade' }),

  /**
   * 入力値 JSON
   * 型: EntryData = Record<string, string | number | string[]>
   * 例: { "name": "山田太郎", "age": 30, "tags": ["A", "B"] }
   * キーは FormField.name と一致する
   */
  dataJson: text('data_json', { mode: 'json' })
    .$type<EntryData>()
    .notNull(),

  /**
   * 送信ユーザ ID
   * ログイン済み入力者は users.id を記録
   * 将来的に匿名入力を許可する場合は NULL とする
   */
  submittedBy: text('submitted_by').references(() => users.id, {
    onDelete: 'set null',
  }),

  submittedAt: text('submitted_at')
    .notNull()
    .default(sql`(datetime('now', 'localtime'))`),

  /** 送信元 IP アドレス（監査・不正利用確認用）*/
  ipAddress: text('ip_address'),
});

// ─────────────────────────────────────────────────────────────────
// notification_templates
// ─────────────────────────────────────────────────────────────────

export const notificationTemplates = sqliteTable(
  'notification_templates',
  {
    id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),

    /** どのフォームの通知設定か（フォーム削除時は通知設定も削除）*/
    formId: integer('form_id')
      .notNull()
      .references(() => formDefinitions.id, { onDelete: 'cascade' }),

    /**
     * 通知チャネル
     * 'email' = メール送信
     * 'slack' = Slack Incoming Webhook
     */
    channel: text('channel', { enum: ['email', 'slack'] }).notNull(),

    /**
     * 件名テンプレート（email のみ使用）
     * 差し込みタグ: {{form_title}} {{submitted_at}}
     * 例: "新規入力: {{form_title}}"
     */
    subjectTemplate: text('subject_template'),

    /**
     * 本文テンプレート
     * 差し込みタグ: {{form_title}} {{submitted_at}} {{field.項目名}}
     * 例: "{{form_title}} に入力がありました。\n氏名: {{field.name}}"
     */
    bodyTemplate: text('body_template').notNull(),

    /** 通知有効フラグ（false = 通知しない）*/
    isEnabled: integer('is_enabled', { mode: 'boolean' })
      .notNull()
      .default(false),

    /**
     * チャネル固有の追加設定 JSON
     * email: EmailExtra = { to: string[], cc?: string[] }
     * slack: SlackExtra = { webhookUrl: string }
     */
    extraJson: text('extra_json', { mode: 'json' })
      .$type<EmailExtra | SlackExtra>(),

    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now', 'localtime'))`),
  },
  (t) => ({
    /**
     * UNIQUE 制約: 1フォームにつき channel ごとに1レコードのみ許可
     * upsert パターン: db.insert(...).onConflictDoUpdate({ target: [formId, channel] })
     */
    uniqFormChannel: unique('uq_form_channel').on(t.formId, t.channel),
  }),
);

// ─────────────────────────────────────────────────────────────────
// Relations（Drizzle クエリビルダーの with() で使用）
// ─────────────────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ many }) => ({
  forms: many(formDefinitions),
  entries: many(formEntries),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  forms: many(formDefinitions),
}));

export const formDefinitionsRelations = relations(
  formDefinitions,
  ({ one, many }) => ({
    category: one(categories, {
      fields: [formDefinitions.categoryId],
      references: [categories.id],
    }),
    createdByUser: one(users, {
      fields: [formDefinitions.createdBy],
      references: [users.id],
    }),
    entries: many(formEntries),
    notifications: many(notificationTemplates),
  }),
);

export const formEntriesRelations = relations(formEntries, ({ one }) => ({
  form: one(formDefinitions, {
    fields: [formEntries.formId],
    references: [formDefinitions.id],
  }),
  submittedByUser: one(users, {
    fields: [formEntries.submittedBy],
    references: [users.id],
  }),
}));

export const notificationTemplatesRelations = relations(
  notificationTemplates,
  ({ one }) => ({
    form: one(formDefinitions, {
      fields: [notificationTemplates.formId],
      references: [formDefinitions.id],
    }),
  }),
);

// ─────────────────────────────────────────────────────────────────
// 推論型エクスポート（サービス層・+page.server.ts で利用）
// ─────────────────────────────────────────────────────────────────

export type User              = typeof users.$inferSelect;
export type NewUser           = typeof users.$inferInsert;

export type Category          = typeof categories.$inferSelect;
export type NewCategory       = typeof categories.$inferInsert;

export type FormDefinitionRow = typeof formDefinitions.$inferSelect;
export type NewFormDefinition = typeof formDefinitions.$inferInsert;

export type FormEntry         = typeof formEntries.$inferSelect;
export type NewFormEntry      = typeof formEntries.$inferInsert;

export type NotificationTemplate    = typeof notificationTemplates.$inferSelect;
export type NewNotificationTemplate = typeof notificationTemplates.$inferInsert;

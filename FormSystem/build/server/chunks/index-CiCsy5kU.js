import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { mkdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { sqliteTable, text, integer, unique, index } from 'drizzle-orm/sqlite-core';
import { sql, relations } from 'drizzle-orm';

const users = sqliteTable("users", {
  /** 主キー: crypto.randomUUID() で生成 */
  id: text("id").primaryKey(),
  /** ログインID（一意） */
  username: text("username").notNull().unique(),
  /** メールアドレス（通知・連絡用）*/
  email: text("email"),
  /** Argon2id / bcrypt ハッシュ。平文・可逆暗号は絶対に格納しない */
  passwordHash: text("password_hash").notNull(),
  /** TOTP シークレット（AES-256-GCM 暗号化後に格納）。NULL = MFA 未設定 */
  mfaSecret: text("mfa_secret"),
  /** MFA 有効フラグ */
  mfaEnabled: integer("mfa_enabled", { mode: "boolean" }).notNull().default(false),
  /** ログイン失敗連続回数 */
  loginFailCount: integer("login_fail_count").notNull().default(0),
  /** アカウントロック解除日時（NULL = ロックなし） */
  lockedUntil: text("locked_until"),
  /**
   * ロール
   * 'admin'  = システム管理者（全権限）
   * 'input'  = 入力者
   * カスタムロール文字列も使用可
   */
  role: text("role").notNull().default("input"),
  /** アカウント有効フラグ（false = 論理削除） */
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  /** 最終ログイン日時（セッション一覧表示用） */
  lastLoginAt: text("last_login_at")
});
const categories = sqliteTable("categories", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** カテゴリ名（例: "申請系", "調査系"）*/
  name: text("name").notNull(),
  /**
   * 表示色（CSS 16進カラーコード）
   * 画面上でフォームをカテゴリ別に色分けする用途
   * デフォルト: indigo (#6366f1)
   */
  color: text("color").default("#6366f1"),
  /** 表示順（昇順）*/
  sortOrder: integer("sort_order").default(0),
  /** 親カテゴリ ID（NULL = ルートカテゴリ）*/
  parentId: integer("parent_id"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const formDefinitions = sqliteTable("form_definitions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** フォーム名（管理画面・入力ページ上部に表示）*/
  title: text("title").notNull(),
  /** フォームの説明文（入力ページに表示）*/
  description: text("description"),
  /** カテゴリ（カテゴリ削除時は NULL に）*/
  categoryId: integer("category_id").references(() => categories.id, {
    onDelete: "set null"
  }),
  /**
   * フォーム項目定義 JSON
   * 型: FormDefinition（src/lib/types/form.ts 参照）
   * 構造: { fields: FormField[] }
   */
  definitionJson: text("definition_json", { mode: "json" }).$type().notNull(),
  /** 公開状態: 'draft' = 下書き / 'published' = 公開中 */
  status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
  /** 公開開始日時（NULL = 即時公開）ISO 8601 文字列 */
  publishStart: text("publish_start"),
  /** 公開終了日時（NULL = 無期限）ISO 8601 文字列 */
  publishEnd: text("publish_end"),
  /** 回答上限件数（NULL = 無制限） */
  maxEntries: integer("max_entries"),
  /** フォーム閲覧回数（ページロードごとにカウント） */
  viewCount: integer("view_count").notNull().default(0),
  /**
   * 重複送信防止モード
   * 'none'     = チェックなし（デフォルト）
   * 'user'     = 同一ログインユーザーは1回のみ
   * 'ip'       = 同一IPは1回のみ
   * 'field'    = 指定フィールドの値が重複したら拒否
   */
  duplicateCheck: text("duplicate_check").notNull().default("none"),
  /** 重複チェック対象フィールド名（mode='field' 時に使用） */
  duplicateField: text("duplicate_field"),
  /**
   * ログイン必須フラグ
   * 1（デフォルト）= ログイン必須 / 0 = 未ログインでもアクセス可（公開フォーム）
   */
  requireLogin: integer("require_login", { mode: "boolean" }).notNull().default(true),
  /** 回答データ保持期間（日数）。NULL = 無期限、正数 = N 日後に自動削除 */
  retentionDays: integer("retention_days"),
  /** 作成ユーザ（管理者ロールのみ）*/
  createdBy: text("created_by").notNull().references(() => users.id),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const formEntries = sqliteTable("form_entries", {
  /** 受付番号として利用可能な連番 */
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** どのフォームへの入力か（フォーム削除時はエントリも削除）*/
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /**
   * 入力値 JSON
   * 型: EntryData = Record<string, string | number | string[]>
   * 例: { "name": "山田太郎", "age": 30, "tags": ["A", "B"] }
   * キーは FormField.name と一致する
   */
  dataJson: text("data_json", { mode: "json" }).$type().notNull(),
  /**
   * 送信ユーザ ID
   * ログイン済み入力者は users.id を記録
   * 将来的に匿名入力を許可する場合は NULL とする
   */
  submittedBy: text("submitted_by").references(() => users.id, {
    onDelete: "set null"
  }),
  submittedAt: text("submitted_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  /** 送信元 IP アドレス（監査・不正利用確認用）*/
  ipAddress: text("ip_address"),
  /**
   * 回答ステータス
   * 'new' | 'in_review' | 'approved' | 'rejected'
   */
  status: text("status").notNull().default("new"),
  /** ステータス更新メモ */
  statusNote: text("status_note"),
  /**
   * 暗号化対象フィールド名の JSON 配列
   * 例: ["passport_number", "bank_account"]
   * NULL = 暗号化フィールドなし
   */
  encryptedFields: text("encrypted_fields"),
  /** 下書きフラグ（true = 下書き保存、未送信） */
  isDraft: integer("is_draft", { mode: "boolean" }).notNull().default(false),
  /** べき等キー（二重送信防止用 UUID）。NULL = チェックなし */
  idempotencyKey: text("idempotency_key"),
  /** タグ（JSON 配列）。例: ["要対応","緊急"] */
  tags: text("tags"),
  /** 回答ロックフラグ（#341）。true = 承認後ロック、変更不可 */
  isLocked: integer("is_locked", { mode: "boolean" }).notNull().default(false),
  /** お気に入り（スター）フラグ（#228）。重要な回答にスターを付けて管理 */
  isStarred: integer("is_starred", { mode: "boolean" }).notNull().default(false)
});
const notificationTemplates = sqliteTable(
  "notification_templates",
  {
    id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
    /** どのフォームの通知設定か（フォーム削除時は通知設定も削除）*/
    formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
    /**
     * 通知チャネル
     * 'email' = メール送信
     * 'slack' = Slack Incoming Webhook
     */
    channel: text("channel", { enum: ["email", "slack", "line", "lineworks", "teams"] }).notNull(),
    /**
     * 件名テンプレート（email のみ使用）
     * 差し込みタグ: {{form_title}} {{submitted_at}}
     * 例: "新規入力: {{form_title}}"
     */
    subjectTemplate: text("subject_template"),
    /**
     * 本文テンプレート
     * 差し込みタグ: {{form_title}} {{submitted_at}} {{field.項目名}}
     * 例: "{{form_title}} に入力がありました。\n氏名: {{field.name}}"
     */
    bodyTemplate: text("body_template").notNull(),
    /** 通知有効フラグ（false = 通知しない）*/
    isEnabled: integer("is_enabled", { mode: "boolean" }).notNull().default(false),
    /**
     * 通知対象ロール（JSON 配列）
     * 空/null = 全ロールに通知
     * ['admin','manager'] = admin または manager が送信した場合のみ通知
     */
    notifyRoles: text("notify_roles", { mode: "json" }).$type(),
    /**
     * チャネル固有の追加設定 JSON
     * email: EmailExtra = { to: string[], cc?: string[] }
     * slack: SlackExtra = { webhookUrl: string }
     */
    extraJson: text("extra_json", { mode: "json" }).$type(),
    updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
  },
  (t) => ({
    /**
     * UNIQUE 制約: 1フォームにつき channel ごとに1レコードのみ許可
     * upsert パターン: db.insert(...).onConflictDoUpdate({ target: [formId, channel] })
     */
    uniqFormChannel: unique("uq_form_channel").on(t.formId, t.channel)
  })
);
const conversionSets = sqliteTable("conversion_sets", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 区分名（フォームの resultMapRef から参照するキー）*/
  name: text("name").notNull().unique(),
  /** 説明 */
  description: text("description"),
  /**
   * 変換ルール JSON
   * 型: { from: string; to: string }[]
   */
  mappings: text("mappings", { mode: "json" }).$type().notNull().default([]),
  /** システム管理フラグ（1=システム定義、削除・変更不可） */
  isSystem: integer("is_system", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const computedFormulas = sqliteTable("computed_formulas", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 関数名（JS識別子として使用可能なもの）*/
  name: text("name").notNull().unique(),
  /** 説明 */
  description: text("description"),
  /**
   * 関数本体（複数行 JS）
   * 例: "function sum(a, b) { return a + b; }"
   * フォーム式評価時に eval されてから利用される
   */
  body: text("body").notNull(),
  /** カテゴリ（グループ化用） */
  category: text("category").default("汎用"),
  isEnabled: integer("is_enabled", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const rolePermissions = sqliteTable("role_permissions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** ロール名（'admin' / 'input' / カスタム） */
  role: text("role").notNull(),
  /**
   * 権限キー
   * 例: 'admin.*', 'forms.view', 'forms.edit', 'users.view', etc.
   */
  permission: text("permission").notNull(),
  /** true = 許可, false = 拒否（明示的拒否） */
  granted: integer("granted", { mode: "boolean" }).notNull().default(true)
}, (t) => ({
  uniqRolePerm: unique("uq_role_permission").on(t.role, t.permission)
}));
const categoryAccess = sqliteTable("category_access", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  categoryId: integer("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
  /**
   * アクセス主体タイプ
   * 'role' = ロール全体, 'user' = 個別ユーザー
   */
  subjectType: text("subject_type", { enum: ["role", "user"] }).notNull(),
  /** ロール名またはユーザーID */
  subjectId: text("subject_id").notNull(),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
}, (t) => ({
  uniqCatSubject: unique("uq_cat_subject").on(t.categoryId, t.subjectType, t.subjectId)
}));
const sqlQueries = sqliteTable("sql_queries", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** クエリ名（フォームから参照するキー） */
  name: text("name").notNull().unique(),
  /** 説明 */
  description: text("description"),
  /** SQL本文（SELECTのみ許可）。:paramName 形式の名前付きパラメータ使用可 */
  sqlText: text("sql_text").notNull(),
  /** キャッシュTTL（秒）。0=キャッシュなし */
  cacheTtlSec: integer("cache_ttl_sec").notNull().default(0),
  /**
   * 外部DB接続ID。NULLの場合は内部SQLiteに対して実行。
   * external_db_connections.id を参照。
   */
  externalDbId: integer("external_db_id"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const systemSettings = sqliteTable("system_settings", {
  /** 設定キー（例: 'weather_api_key'）*/
  key: text("key").primaryKey(),
  /** 設定値 */
  value: text("value"),
  /** 説明 */
  description: text("description"),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const externalDbConnections = sqliteTable("external_db_connections", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 接続名（管理画面表示用）*/
  name: text("name").notNull(),
  /** DBタイプ */
  dbType: text("db_type", { enum: ["mysql", "postgresql", "sqlite"] }).notNull(),
  /** ホスト名（SQLiteの場合はNULL可）*/
  host: text("host"),
  /** ポート番号 */
  port: integer("port"),
  /** データベース名 / SQLiteのファイルパス */
  database: text("database").notNull(),
  /** ユーザー名 */
  username: text("username"),
  /** パスワード（平文保存 ― 必要に応じて暗号化すること）*/
  password: text("password"),
  /** 区分（グループ化用ラベル。例: "本番", "開発", "テスト"） */
  category: text("category"),
  /** 説明 */
  description: text("description"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const formReactions = sqliteTable("form_reactions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull(),
  fieldName: text("field_name").notNull(),
  /** 'good' | 'bad' */
  reaction: text("reaction").notNull(),
  ipHash: text("ip_hash"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const auditLogs = sqliteTable("audit_logs", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 操作ユーザー ID（ユーザー削除時は NULL に） */
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  /**
   * 操作種別
   * 'form.create' | 'form.update' | 'form.delete'
   * 'entry.approve' | 'entry.reject' | 'entry.return'
   * 'user.login' | 'user.logout' | 'user.create' | 'user.update'
   * 'api_key.create'
   */
  action: text("action").notNull(),
  /** 対象リソースの種別: 'form' | 'entry' | 'user' | 'api_key' */
  targetType: text("target_type"),
  /** 対象リソースの ID */
  targetId: text("target_id"),
  /** 追加情報（JSON 文字列）*/
  detail: text("detail"),
  /** クライアント IP アドレス */
  ipAddress: text("ip_address"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const entryComments = sqliteTable("entry_comments", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  entryId: integer("entry_id").notNull().references(() => formEntries.id, { onDelete: "cascade" }),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  comment: text("comment").notNull(),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const entryCommentsRelations = relations(entryComments, ({ one }) => ({
  entry: one(formEntries, { fields: [entryComments.entryId], references: [formEntries.id] }),
  user: one(users, { fields: [entryComments.userId], references: [users.id] })
}));
const formEntryChildren = sqliteTable("form_entry_children", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 親エントリ（親削除時に連動削除）*/
  parentEntryId: integer("parent_entry_id").notNull().references(() => formEntries.id, { onDelete: "cascade" }),
  /** どのフォームか */
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /** どの繰り返しグループか（RepeatingGroupField.name）*/
  groupKey: text("group_key").notNull(),
  /** 表示順（0,1,2…）*/
  rowIndex: integer("row_index").notNull().default(0),
  /** そのブロック1件分の入力値 { innerFieldName: value } */
  valuesJson: text("values_json", { mode: "json" }).$type().notNull(),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
}, (t) => ({
  parentGroupIdx: index("idx_entry_children_parent_group").on(t.parentEntryId, t.groupKey)
}));
const datagridRowStatus = sqliteTable("datagrid_row_status", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** グリッドを配置したフォーム（削除時は連動削除）*/
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /** グリッドのフィールド名（DataGridField.name）*/
  fieldName: text("field_name").notNull(),
  /** 参照先フォーム */
  sourceFormId: integer("source_form_id").notNull(),
  /** 参照先のキー情報（form_entries.id = 受付番号）*/
  rowKey: integer("row_key").notNull(),
  /** 処理済フラグ */
  done: integer("done", { mode: "boolean" }).notNull().default(false),
  /** 処理済にした日時（未処理に戻すと NULL）*/
  updatedAt: text("updated_at"),
  /** 更新者 */
  updatedBy: text("updated_by").references(() => users.id, { onDelete: "set null" })
}, (t) => ({
  rowUq: unique("uq_datagrid_row_status").on(t.formId, t.fieldName, t.rowKey),
  gridIdx: index("idx_datagrid_row_status_grid").on(t.formId, t.fieldName)
}));
const formEntryChildrenRelations = relations(formEntryChildren, ({ one }) => ({
  parent: one(formEntries, { fields: [formEntryChildren.parentEntryId], references: [formEntries.id] }),
  form: one(formDefinitions, { fields: [formEntryChildren.formId], references: [formDefinitions.id] })
}));
const apiKeys = sqliteTable("api_keys", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** キーの表示名（管理画面用） */
  name: text("name").notNull(),
  /** 実キーの SHA-256 ハッシュ（平文は発行時のみ表示） */
  keyHash: text("key_hash").notNull().unique(),
  /**
   * 許可スコープ（JSON 配列）
   * 例: ['forms:read', 'forms:write', 'entries:read']
   */
  scopes: text("scopes", { mode: "json" }).$type().notNull().default([]),
  /** 有効フラグ（false = 無効化済み） */
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  /** 最終使用日時 */
  lastUsedAt: text("last_used_at"),
  /** 作成ユーザー（ユーザー削除時は NULL に） */
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const ppConsentLogs = sqliteTable("pp_consent_logs", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 同意ユーザーID（匿名の場合は NULL）*/
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  /** プライバシーポリシーのバージョン文字列（例: "2024-01-01"）*/
  policyVersion: text("policy_version").notNull(),
  /** 同意日時 */
  agreedAt: text("agreed_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  /** 同意時の IP アドレス */
  ipAddress: text("ip_address"),
  /** ユーザーエージェント（省略可）*/
  userAgent: text("user_agent")
});
const termsVersions = sqliteTable("terms_versions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** バージョン文字列（例: "v1.0", "2024-03-01"）*/
  version: text("version").notNull().unique(),
  /** 規約本文（Markdown 可）*/
  content: text("content").notNull(),
  /** 有効フラグ（1件のみ true を持つべき）*/
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(false),
  /** 公開日時 */
  publishedAt: text("published_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  /** 作成ユーザー */
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const formVersions = sqliteTable("form_versions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /** バージョン番号（1から自動インクリメント）*/
  version: integer("version").notNull(),
  /** このバージョン時点の定義JSON */
  definitionJson: text("definition_json", { mode: "json" }).$type().notNull(),
  /** タイトル（変更時のスナップショット）*/
  title: text("title").notNull(),
  /** 変更コメント */
  changeNote: text("change_note"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const formReviewComments = sqliteTable("form_review_comments", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /** コメント対象フィールド名（NULL=フォーム全体へのコメント）*/
  fieldName: text("field_name"),
  comment: text("comment").notNull(),
  /** ステータス: 'open' | 'resolved' | 'dismissed' */
  status: text("status").notNull().default("open"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  resolvedAt: text("resolved_at")
});
const teams = sqliteTable("teams", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  description: text("description"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const teamMembers = sqliteTable("team_members", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  teamId: integer("team_id").notNull().references(() => teams.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  role: text("role").notNull().default("member"),
  joinedAt: text("joined_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const teamWorkspaces = sqliteTable("team_workspaces", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description"),
  teamId: integer("team_id").references(() => teams.id, { onDelete: "set null" }),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const workspaceMembers = sqliteTable("workspace_members", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  workspaceId: integer("workspace_id").notNull().references(() => teamWorkspaces.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  /** 'owner' | 'editor' | 'viewer' */
  role: text("role").notNull().default("viewer"),
  joinedAt: text("joined_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const workspaceForms = sqliteTable("workspace_forms", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  workspaceId: integer("workspace_id").notNull().references(() => teamWorkspaces.id, { onDelete: "cascade" }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  addedAt: text("added_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const scheduledExports = sqliteTable("scheduled_exports", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  /** cron式（例: "0 9 * * 1" = 毎週月曜9時）*/
  cronExpression: text("cron_expression").notNull(),
  /** エクスポート形式: 'csv' | 'xlsx' */
  format: text("format").notNull().default("csv"),
  /** 送信先メールアドレス（JSON配列）*/
  recipientEmails: text("recipient_emails", { mode: "json" }).$type().notNull().default([]),
  /** 有効フラグ */
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  lastRunAt: text("last_run_at"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const entryEditRequests = sqliteTable("entry_edit_requests", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  entryId: integer("entry_id").notNull().references(() => formEntries.id, { onDelete: "cascade" }),
  /** 変更内容（JSON）*/
  requestedData: text("requested_data", { mode: "json" }).$type().notNull(),
  /** 変更理由 */
  reason: text("reason"),
  /** 'pending' | 'approved' | 'rejected' */
  status: text("status").notNull().default("pending"),
  requestedBy: text("requested_by").references(() => users.id, { onDelete: "set null" }),
  reviewedBy: text("reviewed_by").references(() => users.id, { onDelete: "set null" }),
  requestedAt: text("requested_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  reviewedAt: text("reviewed_at")
});
const gdprDeletionRequests = sqliteTable("gdpr_deletion_requests", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  /** 削除対象のユーザーID（NULL=メールで特定）*/
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  /** 申請者のメールアドレス */
  email: text("email").notNull(),
  reason: text("reason"),
  /** 'pending' | 'processing' | 'completed' | 'rejected' */
  status: text("status").notNull().default("pending"),
  /** 削除したテーブル・件数の記録（JSON）*/
  deletionLog: text("deletion_log", { mode: "json" }).$type(),
  requestedAt: text("requested_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  processedAt: text("processed_at"),
  processedBy: text("processed_by").references(() => users.id, { onDelete: "set null" })
});
const slaSettings = sqliteTable("sla_settings", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }).unique(),
  /** 対応期限（分）*/
  responseMinutes: integer("response_minutes").notNull().default(60),
  /** エスカレーション期限（分）*/
  escalationMinutes: integer("escalation_minutes"),
  /** アラート通知先（JSON配列）*/
  alertEmails: text("alert_emails", { mode: "json" }).$type().notNull().default([]),
  /** 代理承認者ユーザーIDリスト（JSON配列）*/
  proxyApprovers: text("proxy_approvers", { mode: "json" }).$type().notNull().default([]),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const usersRelations = relations(users, ({ many }) => ({
  forms: many(formDefinitions),
  entries: many(formEntries),
  auditLogs: many(auditLogs),
  apiKeys: many(apiKeys)
}));
const categoriesRelations = relations(categories, ({ many }) => ({
  forms: many(formDefinitions)
}));
const formDefinitionsRelations = relations(
  formDefinitions,
  ({ one, many }) => ({
    category: one(categories, {
      fields: [formDefinitions.categoryId],
      references: [categories.id]
    }),
    createdByUser: one(users, {
      fields: [formDefinitions.createdBy],
      references: [users.id]
    }),
    entries: many(formEntries),
    notifications: many(notificationTemplates)
  })
);
const formEntriesRelations = relations(formEntries, ({ one, many }) => ({
  form: one(formDefinitions, {
    fields: [formEntries.formId],
    references: [formDefinitions.id]
  }),
  submittedByUser: one(users, {
    fields: [formEntries.submittedBy],
    references: [users.id]
  }),
  comments: many(entryComments)
}));
const notificationTemplatesRelations = relations(
  notificationTemplates,
  ({ one }) => ({
    form: one(formDefinitions, {
      fields: [notificationTemplates.formId],
      references: [formDefinitions.id]
    })
  })
);
const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, {
    fields: [auditLogs.userId],
    references: [users.id]
  })
}));
const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  createdByUser: one(users, {
    fields: [apiKeys.createdBy],
    references: [users.id]
  })
}));
const formDiscussions = sqliteTable("form_discussions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  formId: integer("form_id").notNull().references(() => formDefinitions.id, { onDelete: "cascade" }),
  parentId: integer("parent_id"),
  body: text("body").notNull(),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const teamAnnouncements = sqliteTable("team_announcements", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  body: text("body").notNull(),
  pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
  teamId: integer("team_id").references(() => teams.id, { onDelete: "set null" }),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`),
  expiresAt: text("expires_at")
});
const cspViolations = sqliteTable("csp_violations", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  blockedUri: text("blocked_uri"),
  violatedDirective: text("violated_directive"),
  documentUri: text("document_uri"),
  reportedAt: text("reported_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const judgmentRuleSets = sqliteTable("judgment_rule_sets", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  description: text("description"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const judgmentConditions = sqliteTable("judgment_conditions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  ruleSetId: integer("rule_set_id").notNull().references(() => judgmentRuleSets.id, { onDelete: "cascade" }),
  parentId: integer("parent_id"),
  operator: text("operator"),
  // 'and' | 'or' (グループノード)
  type: text("type").notNull().default("field"),
  // 'field'|'formula'|'rule_set'|'group'
  fieldName: text("field_name"),
  comparator: text("comparator"),
  // '='|'!='|'>'|'<'|'>='|'<='|'in'|'not_in'|'empty'|'not_empty'
  value: text("value"),
  formulaId: integer("formula_id").references(() => computedFormulas.id, { onDelete: "set null" }),
  formulaComparator: text("formula_comparator"),
  formulaValue: text("formula_value"),
  refRuleSetId: integer("ref_rule_set_id").references(() => judgmentRuleSets.id, { onDelete: "set null" }),
  orderNum: integer("order_num").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`(datetime('now', 'localtime'))`)
});
const schema = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  apiKeys,
  apiKeysRelations,
  auditLogs,
  auditLogsRelations,
  categories,
  categoriesRelations,
  categoryAccess,
  computedFormulas,
  conversionSets,
  cspViolations,
  datagridRowStatus,
  entryComments,
  entryCommentsRelations,
  entryEditRequests,
  externalDbConnections,
  formDefinitions,
  formDefinitionsRelations,
  formDiscussions,
  formEntries,
  formEntriesRelations,
  formEntryChildren,
  formEntryChildrenRelations,
  formReactions,
  formReviewComments,
  formVersions,
  gdprDeletionRequests,
  judgmentConditions,
  judgmentRuleSets,
  notificationTemplates,
  notificationTemplatesRelations,
  ppConsentLogs,
  rolePermissions,
  scheduledExports,
  slaSettings,
  sqlQueries,
  systemSettings,
  teamAnnouncements,
  teamMembers,
  teamWorkspaces,
  teams,
  termsVersions,
  users,
  usersRelations,
  workspaceForms,
  workspaceMembers
}, Symbol.toStringTag, { value: "Module" }));
const MIN_SESSION_SECRET_LENGTH = 16;
function validateEnv() {
  const sessionSecret = process.env.SESSION_SECRET ?? "";
  if (sessionSecret.length < MIN_SESSION_SECRET_LENGTH) {
    throw new Error(
      `[env] SESSION_SECRET が未設定または短すぎます（${MIN_SESSION_SECRET_LENGTH} 文字以上必須）。セッション署名に使用されるため、安全なランダム値を設定してください。`
    );
  }
  const encryptionKey = process.env.ENCRYPTION_KEY ?? "";
  if (encryptionKey.length === 0) {
    console.warn(
      "[env] 警告: ENCRYPTION_KEY が未設定です。暗号化データが正しく復号できず静かに破壊される恐れがあります。"
    );
  }
}
{
  validateEnv();
}
const DATABASE_URL = process.env.DATABASE_URL ?? process.env.DATABASE_PATH ?? "./data/app.db";
mkdirSync(dirname(DATABASE_URL), { recursive: true });
const sqlite = new Database(DATABASE_URL);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");
sqlite.pragma("synchronous = NORMAL");
const db = drizzle(sqlite, { schema });
function getDb() {
  return db;
}
if (existsSync("./drizzle/migrations")) {
  migrate(db, { migrationsFolder: "./drizzle/migrations" });
}

export { ppConsentLogs as A, termsVersions as B, gdprDeletionRequests as C, slaSettings as D, teamWorkspaces as E, teamAnnouncements as F, teams as G, teamMembers as H, judgmentRuleSets as I, judgmentConditions as J, formReactions as K, formEntries as a, formVersions as b, categories as c, db as d, formReviewComments as e, formDefinitions as f, getDb as g, entryEditRequests as h, conversionSets as i, categoryAccess as j, sqlite as k, sqlQueries as l, auditLogs as m, formEntryChildren as n, entryComments as o, notificationTemplates as p, datagridRowStatus as q, rolePermissions as r, systemSettings as s, formDiscussions as t, users as u, computedFormulas as v, scheduledExports as w, cspViolations as x, externalDbConnections as y, apiKeys as z };
//# sourceMappingURL=index-CiCsy5kU.js.map

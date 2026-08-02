# ディレクトリ構成・ルート設計

対象: WEBフォーム生成・入力・通知・ユーザ管理システム  
フレームワーク: SvelteKit 2.x / TypeScript / Drizzle ORM / SQLite

---

## プロジェクト全体ツリー

```
project-root/
├── .env                         # 環境変数（gitignore対象）
├── .env.example                 # 環境変数サンプル（リポジトリに含める）
├── drizzle.config.ts            # Drizzle設定（スキーマパス・DB接続先）
├── svelte.config.js             # SvelteKit設定（adapter-node を使用）
├── vite.config.ts               # Vite設定（$lib エイリアス等）
├── tsconfig.json                # TypeScript設定
├── package.json
│
├── data/                        # SQLiteデータファイル格納ディレクトリ
│   └── app.db                   # SQLiteデータベース本体（gitignore対象）
│
├── drizzle/
│   └── migrations/              # drizzle-kit generate で自動生成されるSQL
│
├── static/                      # 静的ファイル（画像・faviconなど）
│   └── favicon.png
│
└── src/
    ├── app.html                 # HTMLシェル（<head>・<body>の外枠のみ）
    ├── app.d.ts                 # グローバル型拡張（Locals・PageData 等）
    ├── hooks.server.ts          # ★認証・認可の中心。全リクエストを通過する
    │
    ├── lib/                     # $lib エイリアスで参照可能な共有モジュール
    │   ├── server/              # サーバー専用コード（クライアントに送出されない）
    │   │   ├── db/
    │   │   │   ├── schema.ts    # ★Drizzle スキーマ定義（5テーブル ＋ Relations）
    │   │   │   └── index.ts     # DBクライアント初期化・シングルトン export
    │   │   └── services/
    │   │       ├── auth.ts          # セッション生成・検証・Argon2ハッシュ化
    │   │       ├── form.ts          # フォーム定義 CRUD・Zod スキーマ検証
    │   │       ├── entry.ts         # 入力データ保存・検索・ページング・CSV生成
    │   │       ├── notification.ts  # テンプレート展開・メール送信・Slack送信
    │   │       └── user.ts          # ユーザ CRUD・パスワードハッシュ更新
    │   │
    │   ├── types/
    │   │   └── form.ts          # ★FormDefinition・EntryData 等の JSON 型定義
    │   │
    │   ├── components/          # 再利用 Svelte コンポーネント
    │   │   ├── FormBuilder.svelte    # ドラッグ＆ドロップ項目エディタ（管理画面）
    │   │   ├── DynamicForm.svelte    # JSON定義から入力フォームを動的描画
    │   │   ├── DataTable.svelte      # ソート・ページング付きデータ表
    │   │   ├── FieldEditor.svelte    # 項目編集パネル（ビルダー右側スライド）
    │   │   └── Modal.svelte          # 汎用モーダル（確認・追加・編集）
    │   │
    │   └── utils/
    │       ├── template.ts      # 差し込みタグ展開 {{form_title}} {{field.xxx}}
    │       ├── csv.ts           # EntryData 配列 → CSV 文字列変換
    │       └── session.ts       # Cookie 署名・検証（HMAC-SHA256）
    │
    └── routes/                  # SvelteKit ファイルベースルーティング
        ├── +layout.svelte       # ルートレイアウト（フォント・グローバル CSS 読み込み）
        │
        ├── login/
        │   ├── +page.svelte         # SCR-001 ログイン画面
        │   └── +page.server.ts      # actions: login（POST → Cookie 発行）
        │
        ├── (admin)/             # ★ルートグループ（URLに影響しない）
        │   ├── +layout.server.ts    # load: role=admin チェック。不合格は /login へリダイレクト
        │   ├── +layout.svelte       # 管理画面共通レイアウト（サイドナビ・ヘッダ）
        │   │
        │   ├── dashboard/
        │   │   └── +page.svelte         # SCR-100 管理ダッシュボード（件数サマリ）
        │   │
        │   ├── forms/
        │   │   ├── +page.svelte         # SCR-110 フォーム一覧
        │   │   ├── +page.server.ts      # load: フォーム一覧取得
        │   │   ├── new/
        │   │   │   ├── +page.svelte     # SCR-111 フォームビルダー（新規作成）
        │   │   │   └── +page.server.ts  # actions: create
        │   │   └── [id]/
        │   │       ├── +page.svelte     # SCR-111 フォームビルダー（編集）
        │   │       ├── +page.server.ts  # load: 定義取得 / actions: update・delete
        │   │       ├── preview/
        │   │       │   └── +page.svelte # SCR-112 プレビュー（データ保存なし）
        │   │       └── entries/
        │   │           ├── +page.svelte        # SCR-120 データ一覧（統計・フィルタ・一括操作）
        │   │           ├── +page.server.ts     # load: 一覧取得（フィルタ・統計）/ actions: bulkStatus
        │   │           ├── export/
        │   │           │   └── +server.ts      # GET CSV/XLS エクスポート（フィールド選択対応）
        │   │           ├── attachments/
        │   │           │   └── +server.ts      # GET ZIP ダウンロード（添付ファイル一括）
        │   │           └── [entryId]/
        │   │               ├── +page.svelte    # SCR-121 データ詳細（コメント・タグUI）
        │   │               └── +page.server.ts # load: 1件取得+コメント / actions: updateStatus・addComment・setTags
        │   │
        │   ├── users/
        │   │   ├── +page.svelte     # SCR-130 ユーザ管理
        │   │   └── +page.server.ts  # load: 一覧 / actions: add・edit・delete
        │   │
        │   ├── notifications/
        │   │   ├── +page.svelte     # SCR-140 通知設定（フォーム選択 → テンプレ編集）
        │   │   └── +page.server.ts  # load: テンプレ取得 / actions: save・testSend
        │   │
        │   ├── approval/
        │   │   ├── +page.svelte     # SCR-140 承認キュー（pending_approval ステータス一覧）
        │   │   └── +page.server.ts  # load: 一覧 / actions: approve・reject
        │   │
        │   ├── compliance/
        │   │   ├── +page.svelte     # SCR-140 法令対応チェック（10項目チェックリスト）
        │   │   └── +page.server.ts  # load: チェック状態 / actions: save
        │   │
        │   ├── settings/
        │   │   └── password-policy/
        │   │       ├── +page.svelte     # SCR-140 パスワードポリシー設定
        │   │       └── +page.server.ts  # load: ポリシー取得 / actions: save
        │   │
        │   └── backup/
        │       ├── +page.svelte     # SCR-150 バックアップ / エクスポート
        │       └── +page.server.ts  # actions: runBackup・exportFormJson
        │
        ├── (input)/             # ★ルートグループ（入力者用）
        │   ├── +layout.server.ts    # load: 認証済み確認（role は問わない）
        │   ├── +layout.svelte       # シンプルな入力専用レイアウト
        │   └── form/
        │       └── [formId]/
        │           ├── +page.svelte      # SCR-200 動的入力フォーム
        │           ├── +page.server.ts   # load: フォーム定義取得 / actions: submit
        │           └── complete/
        │               └── +page.svelte  # SCR-201 入力完了（受付番号表示）
        │
        └── api/                 # JSON API エンドポイント（+server.ts）
            ├── auth/
            │   ├── login/+server.ts      # POST  ログイン
            │   ├── logout/+server.ts     # POST  ログアウト（Cookie 削除）
            │   └── me/+server.ts         # GET   ログイン情報取得
            ├── forms/
            │   ├── +server.ts            # GET   一覧 / POST 作成
            │   └── [id]/
            │       ├── +server.ts        # GET / PUT / DELETE
            │       ├── export/+server.ts # GET   フォーム定義 JSON ダウンロード
            │       ├── entries/
            │       │   ├── +server.ts              # GET  一覧（検索/ソート/ページング）/ POST 登録
            │       │   ├── export/+server.ts       # GET  CSV/XLS エクスポート（?format=csv|xlsx）
            │       │   └── attachments/+server.ts  # GET  添付ファイル一括 ZIP ダウンロード
            │       └── notifications/
            │           ├── +server.ts        # GET / PUT テンプレート取得・保存
            │           └── test/+server.ts   # POST テスト送信
            ├── entries/
            │   └── [id]/+server.ts       # GET   入力データ詳細
            ├── users/
            │   ├── +server.ts            # GET   一覧 / POST 追加
            │   └── [id]/+server.ts       # PUT / DELETE
            ├── categories/
            │   └── +server.ts            # GET / POST
            └── backup/
                └── +server.ts            # POST  バックアップ実行
```

---

## 主要設計ポイント

### ルートグループ `(admin)` と `(input)`

SvelteKit のルートグループはディレクトリ名を `()` で囲むことで URL に影響を与えずにレイアウトを分離します。

| グループ | URL例 | 適用レイアウト | 認可条件 |
|---|---|---|---|
| `(admin)` | `/dashboard`, `/forms` | 管理画面共通ナビ | `role = admin` |
| `(input)` | `/form/123` | シンプル入力レイアウト | 認証済み（roleは問わない） |

`+layout.server.ts` の `load` 関数でロール確認を行います。  
条件を満たさない場合は `redirect(302, '/login')` を返します。

### `hooks.server.ts` の役割

全リクエストを通過する `handle` 関数でセッション Cookie を検証し、`event.locals.user` にユーザ情報を格納します。  
各ルートの `+page.server.ts` / `+layout.server.ts` は `event.locals.user` を参照します。  
認証ロジックをフックに集中させることで、各ルートでの重複実装を防ぎます。

### サービス層（`lib/server/services/`）

ルートと DB 操作の間に薄いサービス層を置きます。  
`+page.server.ts` はサービスを呼び出すだけにし、ビジネスロジックをルートに書きません。  
例：`entry.ts` の `saveEntry` は「DBへの保存」と「通知送信の起動」をまとめて担います。

### API ルート（`api/`）と Page Server Actions の使い分け

| 方式 | 使用箇所 | 特徴 |
|---|---|---|
| `+server.ts`（REST API） | データ一覧取得、CSV出力、通知テスト等 | JSON応答。非同期フェッチで利用 |
| `+page.server.ts` の actions | ログイン、フォーム入力送信、ユーザ追加等 | CSRF対策が標準適用。プログレッシブエンハンスメント対応 |

### 環境変数（`.env.example`）

```
# SQLiteデータベースファイルパス
DATABASE_URL=./data/app.db

# セッションCookie署名秘密鍵（openssl rand -base64 32 で生成する）
SESSION_SECRET=replace-with-random-32-byte-secret

# SMTP設定
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=yourpassword
SMTP_FROM="フォームシステム <noreply@example.com>"
```

---

## セットアップコマンド（初回）

```bash
# 依存インストール
npm install

# DBマイグレーション生成（schema.ts → SQL）
npx drizzle-kit generate

# マイグレーション適用
npx drizzle-kit migrate

# 開発サーバ起動
npm run dev

# 本番ビルド（adapter-node）
npm run build
node build
```

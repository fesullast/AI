/**
 * @file drizzle.config.ts（プロジェクトルートに配置）
 *
 * drizzle-kit コマンドで参照される設定ファイル
 *
 * よく使うコマンド:
 *   npx drizzle-kit generate   # schema.ts の変更を SQL マイグレーションとして出力
 *   npx drizzle-kit migrate    # 未適用のマイグレーションを DB に適用
 *   npx drizzle-kit studio     # ブラウザでDBの中身を確認（開発時）
 */

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',

  /** スキーマ定義ファイルのパス */
  schema: './src/lib/server/db/schema.ts',

  /** drizzle-kit generate で生成される SQL の出力先 */
  out: './drizzle/migrations',

  dbCredentials: {
    /**
     * DATABASE_URL 環境変数が未設定の場合は ./data/app.db を使用する。
     * 本番では .env に DATABASE_URL を明示すること。
     */
    url: process.env.DATABASE_URL ?? './data/app.db',
  },

  /** マイグレーションSQL生成時にカラムの変更をより正確に検出する */
  strict: true,
});

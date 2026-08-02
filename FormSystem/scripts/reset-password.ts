#!/usr/bin/env node
/**
 * @file scripts/reset-password.ts
 *
 * 既存ユーザーのパスワードをリセットする救済スクリプト
 *
 * 使い方:
 *   npm run reset-password -- <ユーザーID> <新しいパスワード>
 *   例: npm run reset-password -- admin NewPass456!
 *
 * ログインできない場合に使用してください。
 */

import { existsSync, readFileSync } from 'node:fs';
import Database from 'better-sqlite3';
import bcrypt   from 'bcryptjs';

function loadDotenv() {
  try {
    for (const line of readFileSync('.env', 'utf-8').split('\n')) {
      const m = line.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
      }
    }
  } catch { /* 無視 */ }
}
loadDotenv();

// ── 引数・環境変数チェック ────────────────────────────────────
const username = process.argv[2]?.trim();
const password = process.env.RESET_PASS ?? process.argv[3];
delete process.env.RESET_PASS;

if (!username || !password) {
  console.error('\n使い方: npm run reset-password -- <ユーザーID> <新しいパスワード>');
  console.error('例:     npm run reset-password -- admin NewPass456!\n');
  process.exit(1);
}
if (password.length < 8) {
  console.error('❌ パスワードは8文字以上にしてください');
  process.exit(1);
}

const DB_PATH = process.env.DATABASE_URL ?? './data/app.db';

if (!existsSync(DB_PATH)) {
  console.error(`❌ DB ファイルが見つかりません: ${DB_PATH}`);
  console.error('   setup.bat を先に実行してください。');
  process.exit(1);
}

const sqlite = new Database(DB_PATH);
sqlite.pragma('journal_mode = WAL');
sqlite.pragma('foreign_keys = ON');

// ユーザーの存在確認
const user = sqlite.prepare('SELECT id, username, role FROM users WHERE username = ?').get(username) as
  { id: string; username: string; role: string } | undefined;

if (!user) {
  console.error(`❌ ユーザーID「${username}」は存在しません。`);
  console.error('   登録済みユーザーを確認するには: npm run check-db');
  sqlite.close();
  process.exit(1);
}

console.log(`\n🔐 「${username}」のパスワードをリセットします…`);

const hash = await bcrypt.hash(password, 12);

const now = new Date().toISOString();
const result = sqlite.prepare(
  'UPDATE users SET password_hash = ?, updated_at = ? WHERE username = ?'
).run(hash, now, username) as { changes: number };

if (result.changes === 0) {
  console.error('❌ 更新に失敗しました。');
  sqlite.close();
  process.exit(1);
}

console.log(`✅ パスワードをリセットしました。`);
console.log(`   ユーザーID : ${username}`);
console.log(`   ロール     : ${user.role}`);
console.log(`   DB         : ${DB_PATH}`);
console.log('\n新しいパスワードでログインしてください。\n');

sqlite.close();

#!/usr/bin/env node
/**
 * @file scripts/check-db.ts
 *
 * DB の状態を確認する診断スクリプト
 * 実行方法: npm run check-db
 *
 * 出力内容:
 *   - DB ファイルのパスと存在確認
 *   - 登録済みユーザー一覧（パスワードハッシュは先頭10文字のみ表示）
 */

import { existsSync, readFileSync } from 'node:fs';
import Database from 'better-sqlite3';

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

const DB_PATH = process.env.DATABASE_URL ?? './data/app.db';

console.log('\n==============================');
console.log(' DB 診断レポート');
console.log('==============================\n');

console.log(`DB パス: ${DB_PATH}`);
console.log(`存在:    ${existsSync(DB_PATH) ? '✓ あり' : '✗ なし'}\n`);

if (!existsSync(DB_PATH)) {
  console.log('DB ファイルが存在しません。');
  console.log('setup.bat を再実行してください。\n');
  process.exit(1);
}

const sqlite = new Database(DB_PATH, { readonly: true });

// テーブル一覧
const tables = sqlite.prepare(
  "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
).all() as { name: string }[];
console.log('テーブル一覧:');
tables.forEach(t => console.log(`  - ${t.name}`));
console.log();

// users テーブルの確認
const hasUsers = tables.some(t => t.name === 'users');
if (!hasUsers) {
  console.log('❌ users テーブルが存在しません。マイグレーションが未適用の可能性があります。\n');
  sqlite.close();
  process.exit(1);
}

// ユーザー一覧
const rows = sqlite.prepare(
  'SELECT id, username, role, is_active, created_at FROM users ORDER BY created_at'
).all() as { id: string; username: string; role: string; is_active: number; created_at: string }[];

console.log(`登録ユーザー数: ${rows.length}`);

if (rows.length === 0) {
  console.log('\n❌ ユーザーが1件も登録されていません。');
  console.log('   npm run seed -- <ユーザーID> <パスワード> を実行してください。\n');
} else {
  console.log('');
  rows.forEach((u, i) => {
    const status = u.is_active ? '有効' : '無効';
    console.log(`  [${i + 1}] ユーザーID: ${u.username}`);
    console.log(`       ロール:    ${u.role}`);
    console.log(`       状態:      ${status}`);
    console.log(`       作成日時:  ${u.created_at}`);
    console.log();
  });
}

// パスワードハッシュの形式確認
const hashes = sqlite.prepare('SELECT username, password_hash FROM users').all() as
  { username: string; password_hash: string }[];
console.log('パスワードハッシュ形式:');
hashes.forEach(u => {
  const h = u.password_hash ?? '';
  const valid = h.startsWith('$2b$') || h.startsWith('$2a$');
  console.log(`  ${u.username}: ${valid ? '✓ bcrypt 形式' : '❌ 不正な形式'} (${h.substring(0, 10)}…)`);
});

console.log('\n==============================\n');
sqlite.close();

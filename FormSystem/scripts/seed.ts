#!/usr/bin/env node
/**
 * @file scripts/seed.ts
 *
 * 初期管理者ユーザーを作成するセットアップスクリプト。
 *
 * 実行方法（パスワードを環境変数で渡す ← 特殊文字問題を回避）:
 *   setup.bat 経由:  自動で環境変数を設定して呼ぶ
 *   手動実行:
 *     $env:SEED_PASS="MyPassword"; npm run seed -- admin; Remove-Item Env:SEED_PASS
 *
 * 後方互換として CLI 引数も受け付ける:
 *   npm run seed -- admin MyPassword123
 */

import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import Database        from 'better-sqlite3';
import { drizzle }     from 'drizzle-orm/better-sqlite3';
import { migrate }     from 'drizzle-orm/better-sqlite3/migrator';
import bcrypt          from 'bcryptjs';

// ── .env を手動ロード ──────────────────────────────────────────
function loadDotenv() {
  try {
    for (const line of readFileSync('.env', 'utf-8').split('\n')) {
      const m = line.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
      }
    }
  } catch { /* .env がない場合は無視 */ }
}
loadDotenv();

// ── 引数・環境変数チェック ────────────────────────────────────
const username = process.argv[2]?.trim();

// パスワードは環境変数を優先（PowerShell の特殊文字解釈を回避）
// 環境変数 SEED_PASS がなければ CLI 第3引数を使用する
const password = process.env.SEED_PASS ?? process.argv[3];

// 使用後は環境変数を消去（セキュリティ）
delete process.env.SEED_PASS;

if (!username || !password) {
  console.error('\n使い方:');
  console.error('  通常:   npm run seed -- <ユーザーID> <パスワード>');
  console.error('  推奨:   $env:SEED_PASS="パスワード"; npm run seed -- <ユーザーID>');
  console.error('\n例:     npm run seed -- admin MySecurePass123!\n');
  process.exit(1);
}
if (password.length < 8) {
  console.error('❌ パスワードは8文字以上にしてください');
  process.exit(1);
}

const DB_PATH        = process.env.DATABASE_URL ?? './data/app.db';
const MIGRATIONS_DIR = './drizzle/migrations';

// ── DB セットアップ ────────────────────────────────────────────
console.log(`\n🗄  DB: ${DB_PATH}`);
mkdirSync('./data', { recursive: true });

const sqlite = new Database(DB_PATH);
sqlite.pragma('journal_mode = WAL');
sqlite.pragma('foreign_keys = ON');

const db = drizzle(sqlite);

// ── マイグレーション ───────────────────────────────────────────
if (!existsSync(MIGRATIONS_DIR)) {
  console.error('❌ ./drizzle/migrations が見つかりません');
  console.error('   npm run db:generate を実行してから再試行してください');
  sqlite.close();
  process.exit(1);
}

console.log('📦 マイグレーションを適用中…');
try {
  migrate(db, { migrationsFolder: MIGRATIONS_DIR });
  console.log('✓ マイグレーション完了');
} catch (err) {
  console.error('❌ マイグレーション失敗:', err);
  sqlite.close();
  process.exit(1);
}

// ── 重複確認（生 SQLite）────────────────────────────────────────
const existing = sqlite.prepare(
  'SELECT id FROM users WHERE username = ? LIMIT 1'
).get(username);

if (existing) {
  console.error(`❌ ユーザーID「${username}」は既に存在します`);
  console.error('   パスワードをリセットするには: scripts\\reset-password.bat または');
  console.error('   npm run reset-password -- <ユーザーID> <新パスワード>');
  sqlite.close();
  process.exit(1);
}

// ── パスワードハッシュ化 ───────────────────────────────────────
console.log('🔐 パスワードをハッシュ化中（bcrypt rounds=12）…');
const passwordHash = await bcrypt.hash(password, 12);

// ── ユーザー挿入（生 SQLite）────────────────────────────────────
const now = new Date().toISOString();
sqlite.prepare(
  `INSERT INTO users (id, username, password_hash, role, is_active, created_at, updated_at)
   VALUES (?, ?, ?, 'admin', 1, ?, ?)`
).run(randomUUID(), username, passwordHash, now, now);

// ── 組み込み計算式の初期投入 ──────────────────────────────────
console.log('📐 組み込み計算式を追加中…');
const insertFormula = sqlite.prepare(`
  INSERT OR IGNORE INTO computed_formulas (name, description, body, category, is_enabled, created_at, updated_at)
  VALUES (?, ?, ?, ?, 1, datetime('now','localtime'), datetime('now','localtime'))
`);
const BUILTIN_FORMULAS: Array<{ name: string; description: string; body: string; category: string }> = [
  // ── 税計算 ─────────────────────────────────────────────────────
  {
    name: 'calcTax',
    category: '税計算',
    description: '消費税額を計算（10%・切り捨て）',
    body:
`function calcTax(amount) {
  return Math.floor(Number(amount) * 0.1);
}`,
  },
  {
    name: 'calcTaxIncluded',
    category: '税計算',
    description: '税込金額を計算（10%・切り捨て）',
    body:
`function calcTaxIncluded(amount) {
  return Math.floor(Number(amount) * 1.1);
}`,
  },
  {
    name: 'calcTaxReduced',
    category: '税計算',
    description: '軽減税率の消費税額を計算（8%・切り捨て）',
    body:
`function calcTaxReduced(amount) {
  return Math.floor(Number(amount) * 0.08);
}`,
  },
  {
    name: 'calcSubtotal',
    category: '税計算',
    description: '数量×単価の小計を計算',
    body:
`function calcSubtotal(price, qty) {
  return Number(price) * Number(qty);
}`,
  },
  // ── 数値・通貨 ─────────────────────────────────────────────────
  {
    name: 'formatCurrency',
    category: '数値',
    description: '金額を日本円カンマ区切り形式に変換（例: 1,234,567）',
    body:
`function formatCurrency(amount) {
  return Number(amount).toLocaleString('ja-JP');
}`,
  },
  {
    name: 'zeroPad',
    category: '数値',
    description: '数値をゼロ埋めした文字列に変換（例: zeroPad(5,3) → "005"）',
    body:
`function zeroPad(n, digits) {
  return String(Number(n)).padStart(Number(digits), '0');
}`,
  },
  {
    name: 'roundDown',
    category: '数値',
    description: '指定単位で切り捨て（例: roundDown(1234, 100) → 1200）',
    body:
`function roundDown(amount, unit) {
  const u = Number(unit) || 1;
  return Math.floor(Number(amount) / u) * u;
}`,
  },
  {
    name: 'clamp',
    category: '数値',
    description: '値を最小値・最大値の範囲に収める',
    body:
`function clamp(value, min, max) {
  return Math.min(Math.max(Number(value), Number(min)), Number(max));
}`,
  },
  // ── 日付 ───────────────────────────────────────────────────────
  {
    name: 'dateDiff',
    category: '日付',
    description: '2つの日付の差（日数）を返す（from→toが正値）',
    body:
`function dateDiff(from, to) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((new Date(to).getTime() - new Date(from).getTime()) / msPerDay);
}`,
  },
  {
    name: 'calcAge',
    category: '日付',
    description: '生年月日から現在の満年齢を計算',
    body:
`function calcAge(birthdate) {
  const today = new Date();
  const bd = new Date(birthdate);
  let a = today.getFullYear() - bd.getFullYear();
  const m = today.getMonth() - bd.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) a--;
  return a;
}`,
  },
  {
    name: 'formatDateJP',
    category: '日付',
    description: '日付文字列を日本語形式に変換（例: "2024-04-01" → "2024年4月1日"）',
    body:
`function formatDateJP(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
}`,
  },
  {
    name: 'addDays',
    category: '日付',
    description: '日付に指定日数を加算して YYYY-MM-DD 文字列を返す',
    body:
`function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + Number(days));
  return d.toISOString().slice(0, 10);
}`,
  },
  // ── バリデーション ──────────────────────────────────────────────
  {
    name: 'isAdult',
    category: 'バリデーション',
    description: '生年月日から18歳以上かどうかを判定',
    body:
`function isAdult(birthdate) {
  const today = new Date();
  const bd = new Date(birthdate);
  let a = today.getFullYear() - bd.getFullYear();
  const m = today.getMonth() - bd.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) a--;
  return a >= 18;
}`,
  },
  {
    name: 'isValidPostalCode',
    category: 'バリデーション',
    description: '郵便番号の形式を検証（XXX-XXXX または XXXXXXX）',
    body:
`function isValidPostalCode(code) {
  return /^\d{3}-?\d{4}$/.test(String(code));
}`,
  },
  {
    name: 'isValidPhone',
    category: 'バリデーション',
    description: '日本の電話番号形式を検証（ハイフンあり・なし両対応）',
    body:
`function isValidPhone(phone) {
  return /^0\d{1,4}-?\d{1,4}-?\d{3,4}$/.test(String(phone));
}`,
  },
  {
    name: 'isValidEmail',
    category: 'バリデーション',
    description: 'メールアドレスの基本形式を検証',
    body:
`function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email));
}`,
  },
];

let insertedCount = 0;
for (const f of BUILTIN_FORMULAS) {
  const result = insertFormula.run(f.name, f.description, f.body, f.category);
  if (result.changes > 0) insertedCount++;
}
console.log(`✓ 組み込み計算式: ${insertedCount}件追加（既存はスキップ）`);

console.log('\n✅ 管理者ユーザーを作成しました');
console.log(`   ユーザーID : ${username}`);
console.log(`   DB         : ${DB_PATH}`);
console.log('\n次のステップ: start.bat を実行してシステムを起動してください\n');

sqlite.close();

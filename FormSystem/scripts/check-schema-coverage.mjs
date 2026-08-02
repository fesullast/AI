/**
 * @file scripts/check-schema-coverage.mjs
 *
 * types/form.ts の型定義と、保存時バリデーション（services/form.ts の zod スキーマ）の
 * カバレッジを突き合わせる。
 *
 * zod のオブジェクトスキーマは既定で「未宣言キーを除去」するため、型に存在するのに
 * スキーマに宣言されていないプロパティは保存時に黙って失われる。
 * 実際に primaryColor / chartType 等が失われる不具合が発生したため、
 * その再発をこのスクリプトで検出する。
 *
 * 使い方: node scripts/check-schema-coverage.mjs
 * 未宣言プロパティがある場合は一覧を出力して終了コード 1 を返す。
 */
import fs from 'node:fs';

const types = fs.readFileSync('src/lib/types/form.ts', 'utf8').replace(/\r/g, '');
const schema = fs.readFileSync('src/lib/server/services/form.ts', 'utf8').replace(/\r/g, '');

/** スキーマ本文から `key: z.…` 形式で宣言済みのキー名を集める（改行を挟む記述も拾う） */
function declaredKeys(segment) {
  const flat = segment.replace(/\s+/g, ' ');
  // `key: z.…`（改行を挟む場合あり）と `key: someSchema` の両方を拾う
  return new Set([...flat.matchAll(/(\w+):\s*(?:z\s*\.|\w*[sS]chema\b)/g)].map((m) => m[1]));
}

/** interface 本文の直下（インデント2）のプロパティ名を集める */
function interfaceProps(body) {
  return [...body.matchAll(/^ {2}(\w+)\??\s*:/gm)].map((m) => m[1]);
}

const slice = (from, to) => schema.slice(schema.indexOf(from), schema.indexOf(to));

// ── フィールドスキーマ ─────────────────────────────────────────
const fieldDeclared = declaredKeys(slice('const baseFieldSchema', 'const timerActionSchema'));
const fieldMissing = new Set();
const ifaceRe = /export interface (\w*Field\w*)\s*(?:extends [^{]+)?\{([\s\S]*?)\n\}/g;
let m;
while ((m = ifaceRe.exec(types))) {
  for (const p of interfaceProps(m[2])) if (!fieldDeclared.has(p)) fieldMissing.add(`${m[1]}.${p}`);
}

// ── フォーム定義スキーマ ───────────────────────────────────────
const defDeclared = declaredKeys(slice('export const formDefinitionSchema', 'export function validateDefinition'));
const defBody = types.slice(types.indexOf('export interface FormDefinition'));
const defMissing = interfaceProps(defBody.slice(0, defBody.indexOf('\n}\n')))
  .filter((p) => !defDeclared.has(p));

const total = fieldMissing.size + defMissing.length;
if (total === 0) {
  console.log('✓ 型定義のプロパティはすべて zod スキーマで宣言されています');
  process.exit(0);
}
if (defMissing.length) {
  console.error(`✗ FormDefinition の未宣言プロパティ (${defMissing.length}件):`);
  console.error('  ' + defMissing.join(', '));
}
if (fieldMissing.size) {
  console.error(`✗ フィールド型の未宣言プロパティ (${fieldMissing.size}件):`);
  console.error('  ' + [...fieldMissing].join(', '));
}
console.error('\nスキーマに宣言を追加してください。宣言しないと保存時に値が失われます。');
process.exit(1);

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

const SAMPLE_NAMES = ["田中 太郎", "鈴木 花子", "佐藤 次郎", "山田 美咲", "伊藤 健一", "渡辺 恵", "小林 博", "加藤 由美"];
const SAMPLE_EMAILS = ["taro@example.com", "hanako@example.com", "jiro@example.com", "misaki@example.com"];
const SAMPLE_PHONES = ["090-1234-5678", "080-9876-5432", "070-1111-2222", "03-1234-5678"];
const SAMPLE_TEXT = ["サンプルテキストです", "テスト用の入力値", "モックデータ", "ダミーテキスト"];
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = s * 1664525 + 1013904223 & 4294967295;
    return (s >>> 0) / 4294967296;
  };
}
function generateMockEntry(fields, seed) {
  const rng = seededRandom(seed);
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const data = {};
  for (const f of fields) {
    if (isDisplayOnlyField(f)) continue;
    const fa = f;
    switch (f.type) {
      case "text": {
        if (f.name.includes("name") || f.label?.includes("名前")) {
          data[f.name] = pick(SAMPLE_NAMES);
        } else if (f.name.includes("email") || f.label?.includes("メール")) {
          data[f.name] = pick(SAMPLE_EMAILS);
        } else {
          data[f.name] = pick(SAMPLE_TEXT);
        }
        break;
      }
      case "email_input":
        data[f.name] = pick(SAMPLE_EMAILS);
        break;
      case "phone":
        data[f.name] = pick(SAMPLE_PHONES);
        break;
      case "number": {
        const min = fa.validation?.min ?? 0;
        const max = fa.validation?.max ?? 100;
        data[f.name] = Math.floor(rng() * (max - min + 1)) + min;
        break;
      }
      case "date": {
        const y = 2024 + Math.floor(rng() * 2);
        const m = String(Math.floor(rng() * 12) + 1).padStart(2, "0");
        const d = String(Math.floor(rng() * 28) + 1).padStart(2, "0");
        data[f.name] = `${y}-${m}-${d}`;
        break;
      }
      case "time": {
        const h = String(Math.floor(rng() * 24)).padStart(2, "0");
        const min = String(Math.floor(rng() * 60)).padStart(2, "0");
        data[f.name] = `${h}:${min}`;
        break;
      }
      case "radio":
      case "select": {
        const opts = fa.options ?? [];
        if (opts.length) data[f.name] = pick(opts);
        break;
      }
      case "checkbox": {
        const opts = fa.options ?? [];
        const count = Math.ceil(rng() * Math.min(opts.length, 3));
        data[f.name] = opts.slice(0, count);
        break;
      }
      case "textarea":
        data[f.name] = pick(SAMPLE_TEXT) + "のサンプルです。";
        break;
      case "slider":
      case "spinner": {
        const min = fa.min ?? 0;
        const max = fa.max ?? 10;
        data[f.name] = Math.floor(rng() * (max - min + 1)) + min;
        break;
      }
      default:
        data[f.name] = `mock_${f.name}_${seed}`;
        break;
    }
  }
  return data;
}
const GET = async ({ params, url, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const count = Math.min(Number(url.searchParams.get("count") ?? "10"), 200);
  const fields = sortedFields(form.definitionJson);
  const entries = Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    formId,
    data: generateMockEntry(fields, formId * 1e3 + i + 1 | 0),
    submittedAt: new Date(Date.now() - i * 864e5).toISOString(),
    status: ["open", "open", "open", "pending_approval", "archived"][i % 5]
  }));
  return json({ count: entries.length, entries });
};

export { GET };
//# sourceMappingURL=_server.ts-B_z78j1W.js.map

import { g as getEntry } from './entry-BbdOH3B3.js';
import { f as getPublishedForm } from './form-DeWeT82d.js';
import { s as sortedFields } from './form2-bhg5kxdo.js';
import 'drizzle-orm';
import 'nodemailer';
import './private-CPYbHR4b.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './notification-B9eGA6_R.js';
import 'node:crypto';
import 'zod';

const load = async ({ url, params }) => {
  const entryId = Number(url.searchParams.get("id"));
  if (!entryId) return { quiz: null, personalizedEnding: null };
  const [entry, form] = await Promise.all([
    getEntry(entryId).catch(() => null),
    getPublishedForm(Number(params.formId)).catch(() => null)
  ]);
  if (!entry || !form) return { quiz: null, personalizedEnding: null };
  const def = form.definitionJson;
  const fields = sortedFields(form.definitionJson);
  const data = entry.dataJson;
  let correct = 0;
  let total = 0;
  const results = [];
  for (const f of fields) {
    const fa = f;
    if (!fa.quizCorrectAnswer) continue;
    total++;
    const yourAnswer = String(data[f.name] ?? "");
    const ok = yourAnswer.trim() === String(fa.quizCorrectAnswer).trim();
    if (ok) correct++;
    results.push({
      label: f.label,
      your: yourAnswer,
      answer: String(fa.quizCorrectAnswer),
      ok
    });
  }
  const score = total > 0 ? Math.round(correct / total * 100) : 0;
  let personalizedEnding = null;
  const endings = def.personalizedEndings ?? [];
  if (endings.length > 0) {
    const entryData = entry.dataJson;
    const matched = endings.find((e) => String(entryData[e.field] ?? "") === e.value);
    if (matched) {
      personalizedEnding = { message: matched.message, icon: matched.icon, ctaUrl: matched.ctaUrl, ctaLabel: matched.ctaLabel };
    }
  }
  return {
    quiz: def.quizMode ? { correct, total, score, results, passingScore: def.quizPassingScore ?? 60 } : null,
    personalizedEnding
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 88;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DaCjChV7.js')).default;
const server_id = "src/routes/(input)/form/[formId]/complete/+page.server.ts";
const imports = ["_app/immutable/nodes/88.arbm_FAW.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/dNukMSIc.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/CAdEkwfD.js","_app/immutable/chunks/DiMfj4GJ.js"];
const stylesheets = ["_app/immutable/assets/88.BUaFuvdD.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=88-5L0x_imJ.js.map

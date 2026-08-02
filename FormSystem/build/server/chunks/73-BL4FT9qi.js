import { f as formDefinitions, a as formEntries, g as getDb } from './index-CiCsy5kU.js';
import { and, eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ url }) => {
  const db = getDb();
  const allForms = await db.select().from(formDefinitions);
  const certForms = allForms.filter((f) => f.definitionJson?.quizMode === true);
  const selectedFormId = parseInt(url.searchParams.get("formId") ?? "0");
  let certRecords = [];
  if (selectedFormId > 0) {
    const entries = await db.select().from(formEntries).where(and(eq(formEntries.formId, selectedFormId), eq(formEntries.isDraft, false)));
    const { scoreQuiz } = await import('./quiz-Cka7DngB.js');
    const form = certForms.find((f) => f.id === selectedFormId);
    if (form) {
      certRecords = entries.map((e) => {
        const score = scoreQuiz(form.definitionJson, e.dataJson);
        form.definitionJson?.quizResultDisplay?.passingScore ?? Math.ceil(score.maxScore * 0.6);
        return {
          entryId: e.id,
          name: String(e.dataJson?.name ?? e.dataJson?.氏名 ?? `回答者#${e.id}`),
          submittedAt: e.submittedAt,
          score: score.score,
          passed: score.passed
        };
      });
    }
  }
  return { certForms, selectedFormId, certRecords };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 73;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CGzLTBbm.js')).default;
const server_id = "src/routes/(admin)/compliance/training-cert/+page.server.ts";
const imports = ["_app/immutable/nodes/73.CcyrTzSp.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BXpehwZA.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/BnahaHBF.js","_app/immutable/chunks/q_hgwsil.js","_app/immutable/chunks/QLtfrSiA.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=73-BL4FT9qi.js.map

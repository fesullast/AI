import { r as runWcagChecks } from './compliance-report-CJHCBCis.js';
import { j as json } from './index-4sqywP0I.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';
import './utils-BAX50FA_.js';

const POST = async ({ request }) => {
  const { formId } = await request.json();
  const wcag = runWcagChecks();
  const total = wcag.passedChecks.length + wcag.failedChecks.length;
  const issues = wcag.failedChecks.map((c) => ({
    criterion: c,
    level: wcag.level,
    message: c
  }));
  return json({
    formId,
    score: Math.round(wcag.score),
    wcagLevel: wcag.level === "none" ? "Fail" : wcag.level,
    issues,
    total,
    passed: wcag.passedChecks.length
  });
};

export { POST };
//# sourceMappingURL=_server.ts-cJVPf6zg.js.map

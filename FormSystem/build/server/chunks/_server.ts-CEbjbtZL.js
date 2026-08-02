import { j as json } from './index-4sqywP0I.js';
import { a as checkEscalations, c as checkSlaViolations } from './sla-CHH3tMDj.js';
import './utils-BAX50FA_.js';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';
import './notification-B9eGA6_R.js';
import 'nodemailer';
import './private-CPYbHR4b.js';

const POST = async ({ request }) => {
  const auth = request.headers.get("authorization") ?? "";
  const secret = process.env.CRON_SECRET ?? "";
  if (secret && auth !== `Bearer ${secret}`) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  const escalation = await checkEscalations();
  const sla = await checkSlaViolations();
  return json({ ok: true, escalation, sla });
};

export { POST };
//# sourceMappingURL=_server.ts-CEbjbtZL.js.map

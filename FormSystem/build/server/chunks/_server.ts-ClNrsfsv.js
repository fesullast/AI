import { e as error, j as json } from './index-4sqywP0I.js';
import { d as db, K as formReactions } from './index-CiCsy5kU.js';
import { sql, and, eq } from 'drizzle-orm';
import { createHash } from 'node:crypto';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function ipHash(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("cf-connecting-ip") ?? "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}
const GET = async ({ params, url }) => {
  const formId = Number(params.formId);
  if (!formId) error(400, "invalid formId");
  const field = url.searchParams.get("field") ?? "";
  if (!field) error(400, "field is required");
  const rows = db.select({ reaction: formReactions.reaction, cnt: sql`COUNT(*)` }).from(formReactions).where(and(eq(formReactions.formId, formId), eq(formReactions.fieldName, field))).groupBy(formReactions.reaction).all();
  const good = rows.find((r) => r.reaction === "good")?.cnt ?? 0;
  const bad = rows.find((r) => r.reaction === "bad")?.cnt ?? 0;
  return json({ good, bad });
};
const POST = async ({ params, request }) => {
  const formId = Number(params.formId);
  if (!formId) error(400, "invalid formId");
  const body = await request.json().catch(() => null);
  const field = String(body?.field ?? "").trim();
  const reaction = String(body?.reaction ?? "");
  if (!field) error(400, "field is required");
  if (reaction !== "good" && reaction !== "bad") error(400, "reaction must be good or bad");
  const hash = ipHash(request);
  db.insert(formReactions).values({ formId, fieldName: field, reaction, ipHash: hash }).run();
  const rows = db.select({ reaction: formReactions.reaction, cnt: sql`COUNT(*)` }).from(formReactions).where(and(eq(formReactions.formId, formId), eq(formReactions.fieldName, field))).groupBy(formReactions.reaction).all();
  const good = rows.find((r) => r.reaction === "good")?.cnt ?? 0;
  const bad = rows.find((r) => r.reaction === "bad")?.cnt ?? 0;
  return json({ good, bad }, { status: 201 });
};

export { GET, POST };
//# sourceMappingURL=_server.ts-ClNrsfsv.js.map

import { e as error, j as json } from './index-4sqywP0I.js';
import { k as sqlite } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const VALID_HOOK_EVENTS = [
  "form.created",
  "form.updated",
  "form.published",
  "entry.created",
  "entry.approved",
  "entry.rejected"
];
function hooksKey(formId) {
  return `lifecycle_hooks_${formId}`;
}
function loadHooks(formId) {
  const row = sqlite.prepare(`SELECT value FROM system_settings WHERE key = ?`).get(hooksKey(formId));
  if (!row) return [];
  try {
    return JSON.parse(row.value);
  } catch {
    return [];
  }
}
function saveHooks(formId, hooks) {
  const key = hooksKey(formId);
  const value = JSON.stringify(hooks);
  const existing = sqlite.prepare(`SELECT key FROM system_settings WHERE key = ?`).get(key);
  if (existing) {
    sqlite.prepare(`UPDATE system_settings SET value = ?, updated_at = datetime('now') WHERE key = ?`).run(value, key);
  } else {
    sqlite.prepare(`INSERT INTO system_settings (key, value, description) VALUES (?, ?, ?)`).run(key, value, `Lifecycle hooks for form ${formId}`);
  }
}
const GET = async ({ params, locals }) => {
  if (!locals.user) throw error(401);
  const hooks = loadHooks(params.formId);
  return json({ hooks });
};
const POST = async ({ params, request, locals }) => {
  if (!locals.user) throw error(401);
  const body = await request.json().catch(() => null);
  if (!body || typeof body.callbackUrl !== "string") {
    throw error(400, "callbackUrl required");
  }
  const events = Array.isArray(body.events) ? body.events.filter((e) => VALID_HOOK_EVENTS.includes(e)) : [...VALID_HOOK_EVENTS];
  if (events.length === 0) throw error(400, "No valid events specified");
  try {
    new URL(body.callbackUrl);
  } catch {
    throw error(400, "Invalid callbackUrl");
  }
  const hook = {
    id: crypto.randomUUID(),
    callbackUrl: body.callbackUrl,
    events,
    secret: typeof body.secret === "string" ? body.secret : void 0,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const hooks = loadHooks(params.formId);
  hooks.push(hook);
  saveHooks(params.formId, hooks);
  return json({ hook }, { status: 201 });
};
const DELETE = async ({ params, url, locals }) => {
  if (!locals.user) throw error(401);
  const id = url.searchParams.get("id");
  if (!id) throw error(400, "id required");
  const hooks = loadHooks(params.formId);
  const next = hooks.filter((h) => h.id !== id);
  if (next.length === hooks.length) throw error(404, "Hook not found");
  saveHooks(params.formId, next);
  return json({ ok: true });
};

export { DELETE, GET, POST };
//# sourceMappingURL=_server.ts-XKhVY8ry.js.map

import { r as redirect, f as fail } from './index-4sqywP0I.js';
import { l as login } from './auth-ByehlG29.js';
import { S as SESSION_COOKIE_NAME, g as getSessionCookieOptions } from './session-DCFvufmm.js';
import { w as writeAuditLog } from './audit-CDxWUyzR.js';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'bcryptjs';
import 'node:crypto';
import './private-CPYbHR4b.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (locals.user?.role === "admin") redirect(302, "/dashboard");
  if (locals.user) redirect(302, "/form");
  return {};
};
const actions = {
  login: async ({ request, cookies }) => {
    const data = await request.formData();
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");
    if (!username || !password) {
      return fail(400, { error: "ユーザーIDとパスワードを入力してください" });
    }
    const ipAddress = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? void 0;
    const result = await login(username, password);
    if (!result.ok) {
      return fail(401, { error: "ユーザーIDまたはパスワードが正しくありません" });
    }
    const userRow = db.select({ mfaEnabled: users.mfaEnabled }).from(users).where(eq(users.id, result.userId)).limit(1).get();
    cookies.set(SESSION_COOKIE_NAME, result.sessionValue, getSessionCookieOptions());
    if (userRow?.mfaEnabled) {
      cookies.set("mfa_pending", "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 300 });
      redirect(302, "/login/mfa");
    }
    await writeAuditLog({ action: "user.login", userId: result.userId, ipAddress });
    redirect(302, result.role === "admin" ? "/dashboard" : "/form");
  },
  logout: async ({ cookies }) => {
    cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
    redirect(302, "/login");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 92;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CGGsLUSw.js')).default;
const server_id = "src/routes/login/+page.server.ts";
const imports = ["_app/immutable/nodes/92.DKtWLCeQ.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js"];
const stylesheets = ["_app/immutable/assets/92.DBGxTsRM.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=92-C3eDKewc.js.map

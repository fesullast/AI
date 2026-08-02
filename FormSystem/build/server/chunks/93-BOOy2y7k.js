import { r as redirect, f as fail } from './index-4sqywP0I.js';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { v as verifyTotp } from './mfa-EKya0NCb.js';
import { w as writeAuditLog } from './audit-CDxWUyzR.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'node:crypto';

const load = async ({ locals, cookies }) => {
  const pending = cookies.get("mfa_pending");
  if (!pending || !locals.user) {
    if (locals.user) redirect(302, "/dashboard");
    redirect(302, "/login");
  }
  return {};
};
const actions = {
  verify: async ({ locals, request, cookies }) => {
    const pending = cookies.get("mfa_pending");
    if (!pending || !locals.user) redirect(302, "/login");
    const data = await request.formData();
    const token = String(data.get("token") ?? "").replace(/\s/g, "");
    const user = db.select({ mfaSecret: users.mfaSecret }).from(users).where(eq(users.id, locals.user.id)).limit(1).get();
    if (!user?.mfaSecret || !verifyTotp(user.mfaSecret, token)) {
      return fail(401, { error: "認証コードが正しくありません" });
    }
    cookies.delete("mfa_pending", { path: "/" });
    const ipAddress = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? void 0;
    await writeAuditLog({ action: "user.login", userId: locals.user.id, ipAddress });
    redirect(302, "/dashboard");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 93;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BqJSFkOW.js')).default;
const server_id = "src/routes/login/mfa/+page.server.ts";
const imports = ["_app/immutable/nodes/93.Knl-_8vC.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/93.DSerwVO3.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=93-BOOy2y7k.js.map

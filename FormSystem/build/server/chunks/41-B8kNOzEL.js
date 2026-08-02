import { r as redirect, f as fail } from './index-4sqywP0I.js';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { v as verifyTotp, g as generateMfaSecret, a as generateOtpAuthUrl } from './mfa-EKya0NCb.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'node:crypto';

const load = async ({ locals }) => {
  if (!locals.user) redirect(302, "/login");
  const user = db.select({
    mfaEnabled: users.mfaEnabled,
    mfaSecret: users.mfaSecret
  }).from(users).where(eq(users.id, locals.user.id)).limit(1).get();
  return {
    mfaEnabled: user?.mfaEnabled ?? false,
    mfaConfigured: !!user?.mfaSecret
  };
};
const actions = {
  /** 新しいシークレットを生成して QR コード用 URL を返す */
  setup: async ({ locals }) => {
    if (!locals.user) redirect(302, "/login");
    const secret = generateMfaSecret();
    const otpAuthUrl = generateOtpAuthUrl(secret, locals.user.username);
    await db.update(users).set({ mfaSecret: secret, mfaEnabled: false }).where(eq(users.id, locals.user.id));
    return { secret, otpAuthUrl };
  },
  /** トークンを検証し、成功したら MFA を有効化する */
  verify: async ({ locals, request }) => {
    if (!locals.user) redirect(302, "/login");
    const data = await request.formData();
    const token = String(data.get("token") ?? "").replace(/\s/g, "");
    const user = db.select({ mfaSecret: users.mfaSecret }).from(users).where(eq(users.id, locals.user.id)).limit(1).get();
    if (!user?.mfaSecret) {
      return fail(400, { error: "MFA セットアップが開始されていません" });
    }
    if (!verifyTotp(user.mfaSecret, token)) {
      return fail(400, { error: "認証コードが正しくありません" });
    }
    await db.update(users).set({ mfaEnabled: true }).where(eq(users.id, locals.user.id));
    return { verified: true };
  },
  /** 現在のトークンを確認して MFA を無効化する */
  disable: async ({ locals, request }) => {
    if (!locals.user) redirect(302, "/login");
    const data = await request.formData();
    const token = String(data.get("token") ?? "").replace(/\s/g, "");
    const user = db.select({ mfaSecret: users.mfaSecret, mfaEnabled: users.mfaEnabled }).from(users).where(eq(users.id, locals.user.id)).limit(1).get();
    if (!user?.mfaEnabled || !user?.mfaSecret) {
      return fail(400, { error: "MFA は有効化されていません" });
    }
    if (!verifyTotp(user.mfaSecret, token)) {
      return fail(400, { error: "認証コードが正しくありません" });
    }
    await db.update(users).set({ mfaEnabled: false, mfaSecret: null }).where(eq(users.id, locals.user.id));
    return { disabled: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 41;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BcEOh4hS.js')).default;
const server_id = "src/routes/(admin)/settings/mfa/+page.server.ts";
const imports = ["_app/immutable/nodes/41.DHMvMdoB.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/41.DpCDm4wN.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=41-B8kNOzEL.js.map

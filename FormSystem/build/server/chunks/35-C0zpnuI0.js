import { f as fail } from './index-4sqywP0I.js';
import { eq, asc } from 'drizzle-orm';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { u as updatePassword, c as createUser } from './auth-ByehlG29.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'bcryptjs';
import 'node:crypto';
import './session-DCFvufmm.js';
import './private-CPYbHR4b.js';

async function listUsers() {
  return db.query.users.findMany({
    orderBy: [asc(users.createdAt)],
    columns: {
      id: true,
      username: true,
      email: true,
      mfaSecret: true,
      mfaEnabled: true,
      loginFailCount: true,
      lockedUntil: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
      lastLoginAt: true,
      passwordHash: false
      // 絶対に返さない
    }
  });
}
async function addUser(params) {
  const existing = await db.query.users.findFirst({
    where: eq(users.username, params.username),
    columns: { id: true }
  });
  if (existing) {
    return { ok: false, reason: "username_taken" };
  }
  const id = await createUser({
    username: params.username,
    password: params.password,
    email: params.email,
    role: params.role ?? "input"
  });
  return { ok: true, id };
}
async function editUser(id, params) {
  const { email, role, isActive, newPassword } = params;
  const updates = {
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (email !== void 0) updates.email = email;
  if (role !== void 0) updates.role = role;
  if (isActive !== void 0) updates.isActive = isActive;
  if (Object.keys(updates).length > 1) {
    await db.update(users).set(updates).where(eq(users.id, id));
  }
  if (newPassword) {
    await updatePassword(id, newPassword);
  }
}
async function deactivateUser(id) {
  await db.update(users).set({ isActive: false, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(users.id, id));
}
async function deleteUserPhysical(id) {
  await db.delete(users).where(eq(users.id, id));
}
const load = async () => {
  return { users: await listUsers() };
};
const actions = {
  add: async ({ request }) => {
    const data = await request.formData();
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const email = String(data.get("email") ?? "").trim() || void 0;
    const role = data.get("role") === "admin" ? "admin" : "input";
    if (!username) return fail(400, { error: "ユーザーIDは必須です", action: "add" });
    if (password.length < 8) return fail(400, { error: "パスワードは8文字以上にしてください", action: "add" });
    const result = await addUser({ username, password, email, role });
    if (!result.ok) return fail(409, { error: "そのユーザーIDは既に使用されています", action: "add" });
    return { success: true };
  },
  edit: async ({ request }) => {
    const data = await request.formData();
    const id = String(data.get("id") ?? "");
    const email = String(data.get("email") ?? "").trim() || null;
    const role = data.get("role") === "admin" ? "admin" : "input";
    const isActive = data.get("isActive") === "true";
    const newPassword = String(data.get("newPassword") ?? "").trim() || void 0;
    if (!id) return fail(400, { error: "IDが不正です", action: "edit" });
    if (newPassword && newPassword.length < 8) {
      return fail(400, { error: "パスワードは8文字以上にしてください", action: "edit" });
    }
    await editUser(id, { email, role, isActive, newPassword });
    return { success: true };
  },
  deactivate: async ({ request, locals }) => {
    const data = await request.formData();
    const id = String(data.get("id") ?? "");
    if (id === locals.user.id) return fail(400, { error: "自分自身を無効化できません" });
    await deactivateUser(id);
    return { success: true };
  },
  delete: async ({ request, locals }) => {
    const data = await request.formData();
    const id = String(data.get("id") ?? "");
    if (id === locals.user.id) return fail(400, { error: "自分自身を削除できません" });
    await deleteUserPhysical(id);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 35;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-NGl7N1An.js')).default;
const server_id = "src/routes/(admin)/users/+page.server.ts";
const imports = ["_app/immutable/nodes/35.DI_rzNxd.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js"];
const stylesheets = ["_app/immutable/assets/35.CNmSFYLH.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=35-C0zpnuI0.js.map

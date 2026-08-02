import { e as error, f as fail } from './index-4sqywP0I.js';
import { s as setRolePermission, r as removeCategoryAccess, a as addCategoryAccess, d as deleteRolePermission, l as listRoles, g as getRolePermissions, b as getCategoryAccessList, P as PERMISSIONS } from './role-BtHtxK6P.js';
import { d as db, c as categories, u as users } from './index-CiCsy5kU.js';
import { asc } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals }) => {
  if (!locals.user) error(401);
  if (locals.user.role !== "admin") error(403, "ロール管理は管理者のみ");
  const roles = listRoles();
  const roleData = roles.map((role) => ({
    role,
    permissions: getRolePermissions(role)
  }));
  const allCategories = db.select().from(categories).orderBy(asc(categories.name)).all();
  const catAccessMap = {};
  for (const cat of allCategories) {
    catAccessMap[cat.id] = getCategoryAccessList(cat.id);
  }
  const allUsers = db.select({ id: users.id, username: users.username, role: users.role }).from(users).orderBy(asc(users.username)).all();
  return {
    roleData,
    allCategories,
    catAccessMap,
    allUsers,
    allPermissions: Object.values(PERMISSIONS)
  };
};
const actions = {
  setPermission: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") error(403);
    const data = await request.formData();
    const role = String(data.get("role") ?? "");
    const permission = String(data.get("permission") ?? "");
    const granted = data.get("granted") === "true";
    if (!role || !permission) return fail(400, { error: "不正なパラメータ" });
    if (permission === "admin.*" && role !== "admin") return fail(400, { error: "admin.* は adminロールのみ設定可能です" });
    await setRolePermission(role, permission, granted);
    return { success: true };
  },
  deletePermission: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") error(403);
    const data = await request.formData();
    const role = String(data.get("role") ?? "");
    const permission = String(data.get("permission") ?? "");
    await deleteRolePermission(role, permission);
    return { success: true };
  },
  addCatAccess: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") error(403);
    const data = await request.formData();
    const categoryId = Number(data.get("categoryId"));
    const subjectType = String(data.get("subjectType") ?? "");
    const subjectId = String(data.get("subjectId") ?? "").trim();
    if (!categoryId || !subjectId) return fail(400, { error: "入力不足" });
    await addCategoryAccess(categoryId, subjectType, subjectId);
    return { success: true };
  },
  removeCatAccess: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") error(403);
    const data = await request.formData();
    const id = Number(data.get("id"));
    if (!id) return fail(400);
    await removeCategoryAccess(id);
    return { success: true };
  },
  addRole: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") error(403);
    const data = await request.formData();
    const roleName = String(data.get("roleName") ?? "").trim();
    if (!roleName || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(roleName)) return fail(400, { error: "無効なロール名" });
    if (roleName === "admin") return fail(400, { error: "admin は予約済みです" });
    await setRolePermission(roleName, "forms.view", true);
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 39;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BWAZWRJZ.js')).default;
const server_id = "src/routes/(admin)/roles/+page.server.ts";
const imports = ["_app/immutable/nodes/39.IdW58r-q.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/BJC4J_21.js","_app/immutable/chunks/Bud7vpF1.js"];
const stylesheets = ["_app/immutable/assets/39.CZfj8GYn.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=39-PUmY98F7.js.map

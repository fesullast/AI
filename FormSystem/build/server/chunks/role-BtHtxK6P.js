import { and, eq } from 'drizzle-orm';
import { d as db, r as rolePermissions, u as users, j as categoryAccess } from './index-CiCsy5kU.js';

const PERMISSIONS = {
  ADMIN_ALL: "admin.*",
  FORMS_VIEW: "forms.view",
  FORMS_EDIT: "forms.edit",
  FORMS_PUBLISH: "forms.publish",
  ENTRIES_VIEW: "entries.view",
  ENTRIES_EXPORT: "entries.export",
  USERS_VIEW: "users.view",
  USERS_EDIT: "users.edit",
  CATEGORIES_VIEW: "categories.view",
  CATEGORIES_EDIT: "categories.edit",
  NOTIFICATIONS_EDIT: "notifications.edit",
  BACKUP_RUN: "backup.run",
  FORMULAS_EDIT: "formulas.edit",
  CONVERSIONS_EDIT: "conversions.edit",
  TABLES_VIEW: "tables.view",
  ROLES_EDIT: "roles.edit",
  SQL_EDIT: "sql.edit"
};
function hasPermission(role, permission) {
  if (role === "admin") return true;
  const rows = db.select().from(rolePermissions).where(
    and(
      eq(rolePermissions.role, role),
      eq(rolePermissions.permission, permission)
    )
  ).all();
  return rows.some((r) => r.granted);
}
function getRolePermissions(role) {
  if (role === "admin") return [PERMISSIONS.ADMIN_ALL];
  return db.select({ permission: rolePermissions.permission }).from(rolePermissions).where(and(eq(rolePermissions.role, role), eq(rolePermissions.granted, true))).all().map((r) => r.permission);
}
function listRoles() {
  const fromUsers = db.selectDistinct({ role: users.role }).from(users).all().map((r) => r.role);
  const fromPerms = db.selectDistinct({ role: rolePermissions.role }).from(rolePermissions).all().map((r) => r.role);
  const all = [.../* @__PURE__ */ new Set([...fromUsers, ...fromPerms, "admin", "input"])];
  return all.sort((a, b) => a === "admin" ? -1 : b === "admin" ? 1 : a.localeCompare(b));
}
async function setRolePermission(role, permission, granted) {
  await db.insert(rolePermissions).values({ role, permission, granted }).onConflictDoUpdate({
    target: [rolePermissions.role, rolePermissions.permission],
    set: { granted }
  });
}
async function deleteRolePermission(role, permission) {
  await db.delete(rolePermissions).where(and(eq(rolePermissions.role, role), eq(rolePermissions.permission, permission)));
}
function getCategoryAccessList(categoryId) {
  return db.select().from(categoryAccess).where(eq(categoryAccess.categoryId, categoryId)).all();
}
async function addCategoryAccess(categoryId, subjectType, subjectId) {
  await db.insert(categoryAccess).values({ categoryId, subjectType, subjectId }).onConflictDoNothing();
}
async function removeCategoryAccess(id) {
  await db.delete(categoryAccess).where(eq(categoryAccess.id, id));
}
function canAccessCategory(categoryId, userId, userRole) {
  if (userRole === "admin") return true;
  const access = db.select().from(categoryAccess).where(eq(categoryAccess.categoryId, categoryId)).all();
  if (access.length === 0) return true;
  return access.some(
    (a) => a.subjectType === "role" && a.subjectId === userRole || a.subjectType === "user" && a.subjectId === userId
  );
}

export { PERMISSIONS as P, addCategoryAccess as a, getCategoryAccessList as b, canAccessCategory as c, deleteRolePermission as d, getRolePermissions as g, hasPermission as h, listRoles as l, removeCategoryAccess as r, setRolePermission as s };
//# sourceMappingURL=role-BtHtxK6P.js.map

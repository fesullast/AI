import { r as redirect } from './index-4sqywP0I.js';
import { g as getRolePermissions } from './role-BtHtxK6P.js';
import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function isGuestAllowedPath(pathname) {
  if (pathname === "/forms") return true;
  if (/^\/forms\/\d+\/preview\/?$/.test(pathname)) return true;
  return false;
}
function isPublicFormsEnabled() {
  const row = db.select({ value: systemSettings.value }).from(systemSettings).where(eq(systemSettings.key, "public_forms_readonly")).get();
  return row?.value === "1";
}
function checkAdminIpAllowlist(clientIp) {
  const row = db.select({ value: systemSettings.value }).from(systemSettings).where(eq(systemSettings.key, "admin_ip_whitelist")).get();
  if (!row?.value?.trim()) return true;
  const allowed = row.value.split(",").map((s) => s.trim()).filter(Boolean);
  return allowed.some((ip) => clientIp.startsWith(ip));
}
const load = async ({ locals, url, getClientAddress }) => {
  if (!locals.user) {
    if (isGuestAllowedPath(url.pathname) && isPublicFormsEnabled()) {
      return {
        user: { id: "", username: "ゲスト", role: "guest" },
        userPerms: ["forms.view"],
        publicReadOnly: true,
        hasFavicon: !!process.env.FAVICON?.trim()
      };
    }
    redirect(302, "/login");
  }
  if (locals.user.role === "admin") {
    try {
      const clientIp = getClientAddress();
      if (!checkAdminIpAllowlist(clientIp)) {
        redirect(302, "/login?blocked=1");
      }
    } catch {
    }
  }
  const { role } = locals.user;
  if (role !== "admin") {
    const perms = getRolePermissions(role);
    if (perms.length === 0) redirect(302, "/login");
  }
  const userPerms = role === "admin" ? ["admin.*"] : getRolePermissions(role);
  return {
    user: locals.user,
    userPerms,
    publicReadOnly: false,
    hasFavicon: !!process.env.FAVICON?.trim()
  };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 2;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-Dph5CkPJ.js')).default;
const server_id = "src/routes/(admin)/+layout.server.ts";
const imports = ["_app/immutable/nodes/2.Qm9k2UeV.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/DEfGuWeN.js","_app/immutable/chunks/B79LgCJy.js","_app/immutable/chunks/CAdEkwfD.js"];
const stylesheets = ["_app/immutable/assets/2.5q2dfrTo.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=2-kd4nQ4p4.js.map

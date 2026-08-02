import { e as error } from './index-4sqywP0I.js';
import { r as requireAdmin } from './guard-BgdeED2H.js';
import { d as db, H as teamMembers, G as teams, u as users } from './index-CiCsy5kU.js';
import { eq, notInArray } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, params }) => {
  requireAdmin(locals);
  const teamId = Number(params.id);
  if (isNaN(teamId)) error(400, "無効なID");
  const team = await db.query.teams.findFirst({ where: eq(teams.id, teamId) });
  if (!team) error(404, "チームが見つかりません");
  const members = await db.select({ id: teamMembers.id, userId: teamMembers.userId, role: teamMembers.role, joinedAt: teamMembers.joinedAt, username: users.username, email: users.email }).from(teamMembers).leftJoin(users, eq(teamMembers.userId, users.id)).where(eq(teamMembers.teamId, teamId));
  const memberUserIds = members.map((m) => m.userId);
  const availableUsers = await db.select({ id: users.id, username: users.username, email: users.email }).from(users).where(memberUserIds.length > 0 ? notInArray(users.id, memberUserIds) : void 0);
  return { team, members, availableUsers };
};
const actions = {
  addMember: async ({ locals, params, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    const userId = String(fd.get("userId") ?? "");
    const role = String(fd.get("role") ?? "member");
    if (!userId) return { error: "ユーザーを選択してください" };
    try {
      await db.insert(teamMembers).values({ teamId: Number(params.id), userId, role });
    } catch {
      return { error: "そのユーザーは既にメンバーです" };
    }
    return { success: true };
  },
  removeMember: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    await db.delete(teamMembers).where(eq(teamMembers.id, Number(fd.get("memberId"))));
    return { success: true };
  },
  updateRole: async ({ locals, request }) => {
    requireAdmin(locals);
    const fd = await request.formData();
    await db.update(teamMembers).set({ role: String(fd.get("role")) }).where(eq(teamMembers.id, Number(fd.get("memberId"))));
    return { success: true };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 82;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Cf7wSM-J.js')).default;
const server_id = "src/routes/(admin)/teams/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/82.BkLGHyFZ.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/82.BLLzJbBD.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=82-BUcNzVAW.js.map

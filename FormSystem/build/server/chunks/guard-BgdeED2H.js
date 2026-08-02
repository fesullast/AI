import { f as fail, e as error } from './index-4sqywP0I.js';

function requireUser(locals) {
  if (!locals.user) throw error(401, "認証が必要です");
  return locals.user;
}
function requireAdmin(locals) {
  const user = requireUser(locals);
  if (user.role !== "admin") throw error(403, "管理者のみ操作できます");
  return user;
}
function guardUser(locals) {
  if (!locals.user) return { ok: false, response: fail(403, { error: "権限がありません" }) };
  return { ok: true, user: locals.user };
}
function guardAdmin(locals) {
  const g = guardUser(locals);
  if (!g.ok) return g;
  if (g.user.role !== "admin") return { ok: false, response: fail(403, { error: "管理者のみ操作できます" }) };
  return g;
}

export { guardAdmin as a, guardUser as g, requireAdmin as r };
//# sourceMappingURL=guard-BgdeED2H.js.map

import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { d as db, u as users } from './index-CiCsy5kU.js';
import { c as createSession } from './session-DCFvufmm.js';

const BCRYPT_ROUNDS = 12;
const DUMMY_HASH = "$2b$12$LCjuSyAp3b6mM/L5vxKl.OKnTM.k.fKHMz5r.2yQvDKTxd7kqbIVq";
async function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}
async function login(username, password) {
  const user = db.select({
    id: users.id,
    passwordHash: users.passwordHash,
    role: users.role,
    isActive: users.isActive,
    loginFailCount: users.loginFailCount,
    lockedUntil: users.lockedUntil
  }).from(users).where(eq(users.username, username)).limit(1).get() ?? null;
  if (user?.lockedUntil) {
    const lockedUntilDate = new Date(user.lockedUntil);
    if (lockedUntilDate > /* @__PURE__ */ new Date()) {
      return { ok: false, reason: "account_locked" };
    }
    db.update(users).set({ loginFailCount: 0, lockedUntil: null }).where(eq(users.id, user.id)).run();
  }
  const hashToVerify = user?.passwordHash ?? DUMMY_HASH;
  let passwordValid = false;
  try {
    passwordValid = await bcrypt.compare(password, hashToVerify);
  } catch {
    return { ok: false, reason: "invalid_credentials" };
  }
  if (!user || !passwordValid) {
    if (user) {
      const newFailCount = (user.loginFailCount ?? 0) + 1;
      const lockedUntil = newFailCount >= 5 ? new Date(Date.now() + 15 * 60 * 1e3).toISOString() : null;
      db.update(users).set({ loginFailCount: newFailCount, lockedUntil }).where(eq(users.id, user.id)).run();
      if (lockedUntil) {
        return { ok: false, reason: "account_locked" };
      }
    }
    return { ok: false, reason: "invalid_credentials" };
  }
  if (!user.isActive) {
    return { ok: false, reason: "account_disabled" };
  }
  db.update(users).set({ lastLoginAt: (/* @__PURE__ */ new Date()).toISOString(), loginFailCount: 0, lockedUntil: null }).where(eq(users.id, user.id)).run();
  const sessionValue = createSession(user.id, user.role);
  return { ok: true, userId: user.id, role: user.role, sessionValue };
}
async function createUser(params) {
  const { username, password, email, role = "input" } = params;
  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  await db.insert(users).values({
    id,
    username,
    email: email ?? null,
    passwordHash,
    role,
    isActive: true
  });
  return id;
}
async function updatePassword(userId, newPassword) {
  const passwordHash = await hashPassword(newPassword);
  await db.update(users).set({ passwordHash, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(users.id, userId));
}

export { createUser as c, login as l, updatePassword as u };
//# sourceMappingURL=auth-ByehlG29.js.map

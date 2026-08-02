import { d as db, z as apiKeys } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { createHash } from 'node:crypto';

async function verifyApiKey(request) {
  const authHeader = request.headers.get("authorization") ?? "";
  const key = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!key) return { valid: false, scopes: [] };
  const keyHash = createHash("sha256").update(key).digest("hex");
  const apiKey = await db.query.apiKeys.findFirst({
    where: eq(apiKeys.keyHash, keyHash)
  });
  if (!apiKey || !apiKey.isActive) return { valid: false, scopes: [] };
  db.update(apiKeys).set({ lastUsedAt: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(apiKeys.id, apiKey.id)).run();
  return {
    valid: true,
    scopes: apiKey.scopes ?? [],
    createdBy: apiKey.createdBy ?? null
  };
}
function hasScope(scopes, required) {
  return scopes.includes("admin.*") || scopes.includes(required);
}

export { hasScope as h, verifyApiKey as v };
//# sourceMappingURL=api-auth-C0Ngvogr.js.map

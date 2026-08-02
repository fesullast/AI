import { eq } from 'drizzle-orm';
import { d as db, u as users, s as systemSettings } from './index-CiCsy5kU.js';
import { s as syncSystemConversionPresets } from './conversion-DmoJYjQJ.js';
import { S as SESSION_COOKIE_NAME, v as verifySession } from './session-DCFvufmm.js';
import { p as private_env } from './private-CPYbHR4b.js';
import * as os from 'node:os';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'node:crypto';

function isAllowedOrigin(origin, port) {
  if (!origin) return true;
  const explicit = private_env.ALLOWED_ORIGINS ?? private_env.ORIGIN ?? "";
  const allowed = explicit.split(",").map((s) => s.trim().replace(/\/$/, "")).filter(Boolean);
  if (allowed.some((a) => origin.startsWith(a))) return true;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  try {
    const ifaces = os.networkInterfaces();
    for (const iface of Object.values(ifaces)) {
      for (const addr of iface ?? []) {
        if (addr.family !== "IPv4" || addr.internal) continue;
        if (addr.address.startsWith("169.254.")) continue;
        const re = new RegExp(`^https?://${addr.address.replace(/\./g, "\\.")}(:\\d+)?$`);
        if (re.test(origin)) return true;
      }
    }
  } catch {
  }
  try {
    const hn = os.hostname();
    const re = new RegExp(`^https?://${hn}(:\\d+)?$`, "i");
    if (re.test(origin)) return true;
  } catch {
  }
  return false;
}
const DEV_ARTIFACT_PREFIXES = ["/.svelte-kit/", "/@vite/", "/@fs/", "/node_modules/.vite/"];
const ADMIN_PATHS = ["/admin", "/forms", "/users", "/categories", "/notifications", "/sessions", "/health"];
function parseAllowedIPs() {
  const raw = private_env.ADMIN_ALLOWED_IPS ?? "";
  if (!raw.trim()) return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean).map((entry) => {
    if (entry.includes("/")) {
      const [ipPart, bits] = entry.split("/");
      const base = ipToInt(ipPart);
      const mask = parseInt(bits, 10);
      return { type: "cidr", base, mask };
    }
    return { type: "exact", ip: entry };
  });
}
function ipToInt(ip) {
  const parts = ip.split(".").map(Number);
  return parts[0] << 24 | parts[1] << 16 | parts[2] << 8 | parts[3];
}
function isAdminIpAllowed(clientIp) {
  const rules = parseAllowedIPs();
  if (rules.length === 0) return true;
  const ipInt = ipToInt(clientIp);
  return rules.some((r) => {
    if (r.type === "exact") return r.ip === clientIp;
    const bits = r.mask;
    if (isNaN(bits) || bits < 0 || bits > 32) return false;
    const maskBits = bits === 0 ? 0 : ~((1 << 32 - bits) - 1) >>> 0;
    return (ipInt >>> 0 & maskBits) === (r.base >>> 0 & maskBits);
  });
}
const RATE_LIMIT_TARGETS = ["/login", "/form/"];
function getSetting(key) {
  try {
    return db.select().from(systemSettings).where(eq(systemSettings.key, key)).get()?.value ?? "";
  } catch {
    return "";
  }
}
const RL_ENABLED = getSetting("rl_enabled") === "1";
const RATE_WINDOW_MS = RL_ENABLED ? (Number(getSetting("rl_window_sec")) || 60) * 1e3 : 6e4;
const RATE_MAX = RL_ENABLED ? Number(getSetting("rl_max_requests")) || 20 : 20;
const rateStore = /* @__PURE__ */ new Map();
function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  entry.count++;
  return entry.count <= RATE_MAX;
}
function isCountryBlocked(countryCode) {
  if (!countryCode) return false;
  const blocked = (private_env.BLOCKED_COUNTRIES ?? "").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
  return blocked.includes(countryCode.toUpperCase());
}
try {
  syncSystemConversionPresets();
} catch {
}
setInterval(() => {
  const now = Date.now();
  for (const [key, val] of rateStore) {
    if (now > val.resetAt) rateStore.delete(key);
  }
}, 3e5);
const handle = async ({ event, resolve }) => {
  const p = event.url.pathname;
  if (DEV_ARTIFACT_PREFIXES.some((prefix) => p.startsWith(prefix))) {
    return new Response(null, { status: 404 });
  }
  if (event.request.method === "POST") {
    const isAutoSaveDraft = event.url.searchParams.has("/autoSaveDraft");
    const isTarget = !isAutoSaveDraft && RATE_LIMIT_TARGETS.some((t) => p.startsWith(t));
    if (isTarget) {
      const ip = event.request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? event.getClientAddress?.() ?? "unknown";
      if (!checkRateLimit(ip)) {
        return new Response("Too Many Requests", {
          status: 429,
          headers: { "Retry-After": "60", "Content-Type": "text/plain" }
        });
      }
    }
  }
  const isAdminPath = ADMIN_PATHS.some((ap) => p === ap || p.startsWith(ap + "/"));
  if (isAdminPath) {
    const clientIp = event.request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? event.getClientAddress?.() ?? "";
    if (clientIp && !isAdminIpAllowed(clientIp)) {
      return new Response("403 Forbidden: IP not allowed", {
        status: 403,
        headers: { "Content-Type": "text/plain" }
      });
    }
  }
  if (p.startsWith("/form/") || p.startsWith("/api/v1/forms/")) {
    const countryCode = event.request.headers.get("x-country-code") ?? event.request.headers.get("cf-ipcountry");
    if (isCountryBlocked(countryCode)) {
      return new Response("Access denied: region restricted", {
        status: 403,
        headers: { "Content-Type": "text/plain" }
      });
    }
  }
  if (event.request.method !== "GET" && event.request.method !== "HEAD") {
    const origin = event.request.headers.get("origin");
    private_env.PORT ?? "3000";
    if (!isAllowedOrigin(origin)) {
      return new Response("Forbidden: origin not allowed", { status: 403 });
    }
  }
  const cookieValue = event.cookies.get(SESSION_COOKIE_NAME);
  event.locals.user = null;
  if (cookieValue) {
    const payload = verifySession(cookieValue);
    if (!payload) {
      event.cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
    } else {
      const user = db.select({
        id: users.id,
        username: users.username,
        role: users.role,
        isActive: users.isActive
      }).from(users).where(eq(users.id, payload.userId)).limit(1).get() ?? null;
      if (user && user.isActive) {
        event.locals.user = {
          id: user.id,
          username: user.username,
          role: user.role
        };
      } else {
        event.cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
      }
    }
  }
  const mfaPending = event.cookies.get("mfa_pending");
  if (mfaPending && event.locals.user) {
    const pathname = event.url.pathname;
    if (!pathname.startsWith("/login/mfa")) {
      return new Response(null, { status: 302, headers: { Location: "/login/mfa" } });
    }
  }
  if (private_env.FORCE_HTTPS === "true") {
    const proto = event.request.headers.get("x-forwarded-proto");
    if (proto === "http") {
      return new Response(null, {
        status: 301,
        headers: { Location: event.url.href.replace(/^http:/, "https:") }
      });
    }
  }
  const response = await resolve(event);
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
};

export { handle };
//# sourceMappingURL=hooks.server-DM7tTKga.js.map

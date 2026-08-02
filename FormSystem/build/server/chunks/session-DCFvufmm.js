import { timingSafeEqual, createHmac } from 'node:crypto';
import { p as private_env } from './private-CPYbHR4b.js';

function getSessionMaxAge() {
  const hours = parseFloat(private_env.SESSION_TIMEOUT_HOURS ?? "8");
  const valid = isFinite(hours) && hours > 0 ? hours : 8;
  return Math.round(valid * 3600);
}
const SESSION_MAX_AGE_SEC = getSessionMaxAge();
function getSecret() {
  const secret = private_env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET 環境変数が設定されていません。.env を確認してください。");
  }
  return secret;
}
function sign(data) {
  return createHmac("sha256", getSecret()).update(data).digest("base64url");
}
function createSession(userId, role) {
  const payload = {
    userId,
    role,
    exp: Math.floor(Date.now() / 1e3) + SESSION_MAX_AGE_SEC
  };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(data);
  return `${data}.${signature}`;
}
function verifySession(cookie) {
  const dotIndex = cookie.lastIndexOf(".");
  if (dotIndex === -1) return null;
  const data = cookie.slice(0, dotIndex);
  const signature = cookie.slice(dotIndex + 1);
  const expected = Buffer.from(sign(data));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }
  let payload;
  try {
    payload = JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
  } catch {
    return null;
  }
  if (Math.floor(Date.now() / 1e3) > payload.exp) return null;
  return payload;
}
const SESSION_COOKIE_NAME = "session";
function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: private_env.NODE_ENV === "production",
    sameSite: "lax",
    // maxAge を指定しない → ブラウザセッションCookie
    // ブラウザを閉じると自動削除される
    // JWT の exp（8時間）はサーバー側で引き続き検証
    path: "/"
  };
}

export { SESSION_COOKIE_NAME as S, createSession as c, getSessionCookieOptions as g, verifySession as v };
//# sourceMappingURL=session-DCFvufmm.js.map

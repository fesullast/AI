import { randomBytes, createHmac } from 'node:crypto';

function base32Decode(input) {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0, value = 0, index = 0;
  const output = Buffer.alloc(Math.ceil(input.length * 5 / 8));
  for (const char of input.toUpperCase().replace(/=+$/, "")) {
    const pos = CHARS.indexOf(char);
    if (pos === -1) continue;
    value = value << 5 | pos;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      output[index++] = value >> bits & 255;
    }
  }
  return output.slice(0, index);
}
function base32Encode(buf) {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0, value = 0, result = "";
  for (const byte of buf) {
    value = value << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      result += CHARS[value >> bits & 31];
    }
  }
  if (bits > 0) result += CHARS[value << 5 - bits & 31];
  while (result.length % 8) result += "=";
  return result;
}
function generateMfaSecret() {
  return base32Encode(randomBytes(20));
}
function generateTotp(secret, window = 0) {
  const key = base32Decode(secret);
  const time = Math.floor((Date.now() / 1e3 + window * 30) / 30);
  const timeBuf = Buffer.alloc(8);
  timeBuf.writeUInt32BE(0, 0);
  timeBuf.writeUInt32BE(time, 4);
  const hmac = createHmac("sha1", key).update(timeBuf).digest();
  const offset = hmac[hmac.length - 1] & 15;
  const code = (hmac[offset] & 127) << 24 | hmac[offset + 1] << 16 | hmac[offset + 2] << 8 | hmac[offset + 3];
  return String(code % 1e6).padStart(6, "0");
}
function verifyTotp(secret, token) {
  return [-1, 0, 1].some((w) => generateTotp(secret, w) === token);
}
function generateOtpAuthUrl(secret, username, issuer = "FormSystem") {
  return `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(username)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;
}

export { generateOtpAuthUrl as a, generateMfaSecret as g, verifyTotp as v };
//# sourceMappingURL=mfa-EKya0NCb.js.map

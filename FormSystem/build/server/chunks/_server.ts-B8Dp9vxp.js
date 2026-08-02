import { existsSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';

const MIME = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".gif": "image/gif",
  ".webp": "image/webp"
};
const DEFAULT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="5" fill="#4f46e5"/>
  <text x="16" y="23" text-anchor="middle" font-family="Arial"
        font-size="19" font-weight="bold" fill="white">F</text>
</svg>`;
const GET = () => {
  const faviconPath = process.env.FAVICON?.trim();
  if (faviconPath && existsSync(faviconPath)) {
    const ext = extname(faviconPath).toLowerCase();
    const mimeType = MIME[ext] ?? "application/octet-stream";
    const buffer = readFileSync(faviconPath);
    return new Response(buffer, {
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "public, max-age=86400",
        "Content-Length": String(buffer.byteLength)
      }
    });
  }
  return new Response(DEFAULT_SVG, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400"
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-B8Dp9vxp.js.map

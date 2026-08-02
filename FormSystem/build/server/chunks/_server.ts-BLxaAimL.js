import { e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import 'nodemailer';
import './index-CiCsy5kU.js';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'drizzle-orm/sqlite-core';

function calcCrc32(buf) {
  let crc = 4294967295;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = crc & 1 ? crc >>> 1 ^ 3988292384 : crc >>> 1;
    }
  }
  return (crc ^ 4294967295) >>> 0;
}
function makeZip(files) {
  new TextEncoder();
  const localHeaders = [];
  const centralDirs = [];
  let offset = 0;
  for (const f of files) {
    const nameBytes = Buffer.from(f.name, "utf8");
    const crc = calcCrc32(f.data);
    const size = f.data.length;
    const lh = Buffer.alloc(30 + nameBytes.length);
    lh.writeUInt32LE(67324752, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(2048, 6);
    lh.writeUInt16LE(0, 8);
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(size, 18);
    lh.writeUInt32LE(size, 22);
    lh.writeUInt16LE(nameBytes.length, 26);
    lh.writeUInt16LE(0, 28);
    nameBytes.copy(lh, 30);
    localHeaders.push(lh, f.data);
    const cd = Buffer.alloc(46 + nameBytes.length);
    cd.writeUInt32LE(33639248, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(2048, 8);
    cd.writeUInt16LE(0, 10);
    cd.writeUInt16LE(0, 12);
    cd.writeUInt16LE(0, 14);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(size, 20);
    cd.writeUInt32LE(size, 24);
    cd.writeUInt16LE(nameBytes.length, 28);
    cd.writeUInt16LE(0, 30);
    cd.writeUInt16LE(0, 32);
    cd.writeUInt16LE(0, 34);
    cd.writeUInt16LE(0, 36);
    cd.writeUInt32LE(0, 38);
    cd.writeUInt32LE(offset, 42);
    nameBytes.copy(cd, 46);
    centralDirs.push(cd);
    offset += lh.length + size;
  }
  const cdBuf = Buffer.concat(centralDirs);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(101010256, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...localHeaders, cdBuf, eocd]);
}
const GET = async ({ params, locals }) => {
  if (locals.user?.role !== "admin") error(403, "Forbidden");
  const formId = Number(params.id);
  const form = await getForm(formId);
  if (!form) error(404, "フォームが見つかりません");
  const uploadRoot = join(process.cwd(), "static", "uploads", String(formId));
  if (!existsSync(uploadRoot)) {
    error(404, "このフォームには添付ファイルがありません");
  }
  const files = [];
  const entryIds = readdirSync(uploadRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const entryId of entryIds) {
    const entryDir = join(uploadRoot, entryId);
    const fnames = readdirSync(entryDir, { withFileTypes: true }).filter((f) => f.isFile()).map((f) => f.name);
    for (const fname of fnames) {
      const data = readFileSync(join(entryDir, fname));
      files.push({ name: `entry_${entryId}/${fname}`, data });
    }
  }
  if (files.length === 0) {
    error(404, "このフォームには添付ファイルがありません");
  }
  const zipBuf = makeZip(files);
  const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const filename = `${form.title}_attachments_${dateStr}.zip`;
  return new Response(new Uint8Array(zipBuf), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`,
      "Content-Length": String(zipBuf.length)
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-BLxaAimL.js.map

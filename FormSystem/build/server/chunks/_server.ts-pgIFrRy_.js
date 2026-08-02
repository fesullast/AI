import { e as error } from './index-4sqywP0I.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import './utils-BAX50FA_.js';

const ALLOWED_FILES = {
  "操作説明書.docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "環境構築手順書.docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "エンドユーザ向け操作説明書.docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "管理者向け操作説明書.docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
};
const GET = async ({ params }) => {
  const filename = params.filename;
  const mimeType = ALLOWED_FILES[filename];
  if (!mimeType) {
    error(404, "ファイルが見つかりません");
  }
  const docsDir = path.resolve("操作説明書");
  const filePath = path.join(docsDir, filename);
  if (!fs.existsSync(filePath)) {
    error(404, "ファイルが見つかりません");
  }
  const buffer = fs.readFileSync(filePath);
  return new Response(buffer, {
    headers: {
      "Content-Type": mimeType,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Content-Length": String(buffer.byteLength)
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-pgIFrRy_.js.map

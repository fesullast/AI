import { k as sqlite } from './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const GET = ({ url, locals }) => {
  if (!locals.user) return new Response("Unauthorized", { status: 401 });
  const formId = url.searchParams.get("formId");
  const encoder = new TextEncoder();
  let closed = false;
  let lastId = 0;
  const stream = new ReadableStream({
    start(controller) {
      function send(data) {
        if (!closed) controller.enqueue(encoder.encode(data));
      }
      function fetchAndSend() {
        try {
          let count;
          let recent;
          if (formId) {
            const row = sqlite.prepare(
              `SELECT count(*) as c FROM form_entries WHERE form_id = ?`
            ).get(parseInt(formId));
            count = row.c;
            recent = sqlite.prepare(
              `SELECT id, form_id as formId, created_at as createdAt
               FROM form_entries WHERE form_id = ? AND id > ?
               ORDER BY id DESC LIMIT 10`
            ).all(parseInt(formId), lastId);
          } else {
            const row = sqlite.prepare(
              `SELECT count(*) as c FROM form_entries`
            ).get();
            count = row.c;
            recent = sqlite.prepare(
              `SELECT id, form_id as formId, created_at as createdAt
               FROM form_entries WHERE id > ?
               ORDER BY id DESC LIMIT 10`
            ).all(lastId);
          }
          if (recent.length > 0) {
            lastId = Math.max(...recent.map((r) => r.id));
          }
          send(`data: ${JSON.stringify({ count, recent, ts: Date.now() })}

`);
        } catch {
          send(`data: ${JSON.stringify({ error: "fetch failed" })}

`);
        }
      }
      fetchAndSend();
      const interval = setInterval(fetchAndSend, 3e3);
      const heartbeat = setInterval(() => {
        if (!closed) send(`: heartbeat

`);
      }, 25e3);
      return () => {
        closed = true;
        clearInterval(interval);
        clearInterval(heartbeat);
      };
    },
    cancel() {
      closed = true;
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-8eYMkNZm.js.map

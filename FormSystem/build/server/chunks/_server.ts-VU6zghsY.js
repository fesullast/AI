import { e as error, t as text } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import './utils-BAX50FA_.js';
import 'zod';
import 'drizzle-orm';
import './index-CiCsy5kU.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

function toIcsDate(d) {
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}
function uid(formId, type) {
  return `form-${formId}-${type}@formsystem`;
}
const GET = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  const now = /* @__PURE__ */ new Date();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FormSystem//Form Calendar//JA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH"
  ];
  const title = def.calendarTitle || form.title || `フォーム #${formId}`;
  if (form.status === "published" && form.updatedAt) {
    const pubDate = new Date(form.updatedAt);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid(formId, "publish")}`,
      `DTSTAMP:${toIcsDate(now)}`,
      `DTSTART:${toIcsDate(pubDate)}`,
      `DTEND:${toIcsDate(new Date(pubDate.getTime() + 36e5))}`,
      `SUMMARY:【公開】${title}`,
      `DESCRIPTION:フォーム「${title}」の公開日`,
      "END:VEVENT"
    );
  }
  const closedAt = def.closedAt;
  if (closedAt) {
    const closeDate = new Date(closedAt);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid(formId, "close")}`,
      `DTSTAMP:${toIcsDate(now)}`,
      `DTSTART:${toIcsDate(closeDate)}`,
      `DTEND:${toIcsDate(new Date(closeDate.getTime() + 36e5))}`,
      `SUMMARY:【締切】${title}`,
      `DESCRIPTION:フォーム「${title}」の受付締切日`,
      "END:VEVENT"
    );
  }
  const entryExpiryDays = def.entryExpiryDays;
  if (entryExpiryDays) {
    const reminderDate = new Date(now.getTime() + entryExpiryDays * 864e5);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid(formId, "expiry")}`,
      `DTSTAMP:${toIcsDate(now)}`,
      `DTSTART:${toIcsDate(reminderDate)}`,
      `DTEND:${toIcsDate(new Date(reminderDate.getTime() + 36e5))}`,
      `SUMMARY:【期限切れ】${title} 回答期限`,
      `DESCRIPTION:フォーム「${title}」の回答有効期限日`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:回答期限が明日に迫っています",
      "END:VALARM",
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return text(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="form-${formId}.ics"`
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-VU6zghsY.js.map

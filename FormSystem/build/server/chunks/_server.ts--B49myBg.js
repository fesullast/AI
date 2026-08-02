import { e as error, t as text, j as json } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { s as sortedFields } from './form2-bhg5kxdo.js';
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

const GET = async ({ params, url, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const format = url.searchParams.get("format") ?? "json";
  const fields = sortedFields(form.definitionJson);
  const def = form.definitionJson;
  const messages = {
    "form.title": form.title ?? "",
    "form.description": def.description ?? "",
    "form.submitLabel": def.submitLabel ?? "送信",
    "form.thankYou": def.thankYouText ?? "入力ありがとうございました。"
  };
  for (const f of fields) {
    const prefix = `field.${f.name}`;
    messages[`${prefix}.label`] = f.label ?? "";
    if (f.helpText) messages[`${prefix}.helpText`] = f.helpText;
    if (f.errorMessage) messages[`${prefix}.errorMessage`] = f.errorMessage;
    if (f.placeholder) messages[`${prefix}.placeholder`] = f.placeholder;
    const opts = f.options ?? [];
    opts.forEach((opt, i) => {
      messages[`${prefix}.option.${i}`] = opt;
    });
  }
  if (format === "pot") {
    const lines = [
      "# Internationalization template for: " + (form.title ?? ""),
      "# Generated at: " + (/* @__PURE__ */ new Date()).toISOString(),
      "# Charset: UTF-8",
      "",
      'msgid ""',
      'msgstr ""',
      '"Content-Type: text/plain; charset=UTF-8\\n"',
      '"Content-Transfer-Encoding: 8bit\\n"',
      ""
    ];
    for (const [key, val] of Object.entries(messages)) {
      if (!val) continue;
      lines.push(`#. key: ${key}`);
      lines.push(`msgid ${JSON.stringify(val)}`);
      lines.push(`msgstr ""`);
      lines.push("");
    }
    return text(lines.join("\n"), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="form-${formId}.pot"`
      }
    });
  }
  return json(messages, {
    headers: { "Content-Disposition": `attachment; filename="form-${formId}.i18n.json"` }
  });
};

export { GET };
//# sourceMappingURL=_server.ts--B49myBg.js.map

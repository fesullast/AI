import { e as error, t as text } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { s as sortedFields, i as isDisplayOnlyField } from './form2-bhg5kxdo.js';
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

const GET = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const fields = sortedFields(form.definitionJson).filter((f) => !isDisplayOnlyField(f));
  const title = (form.title ?? "Form").replace(/\s+/g, "").replace(/[^\w]/g, "");
  const lines = [
    `// Auto-generated Zod schema for form: ${form.title} (id: ${formId})`,
    `// Generated at: ${(/* @__PURE__ */ new Date()).toISOString()}`,
    "import { z } from 'zod';",
    "",
    `export const ${title}Schema = z.object({`
  ];
  for (const f of fields) {
    const fa = f;
    let zodExpr = "z.string()";
    switch (f.type) {
      case "number":
      case "slider":
      case "spinner": {
        let expr = "z.number()";
        if (fa.validation?.min !== void 0) expr += `.min(${fa.validation.min})`;
        if (fa.validation?.max !== void 0) expr += `.max(${fa.validation.max})`;
        zodExpr = expr;
        break;
      }
      case "email_input":
        zodExpr = "z.string().email()";
        break;
      case "date":
        zodExpr = 'z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/, "YYYY-MM-DD形式で入力してください")';
        break;
      case "checkbox": {
        const opts = fa.options?.map((o) => JSON.stringify(o)) ?? [];
        zodExpr = opts.length ? `z.array(z.enum([${opts.join(", ")}]))` : "z.array(z.string())";
        break;
      }
      case "radio":
      case "select": {
        const opts = fa.options?.map((o) => JSON.stringify(o)) ?? [];
        zodExpr = opts.length ? `z.enum([${opts.join(", ")}])` : "z.string()";
        break;
      }
      case "textarea": {
        let expr = "z.string()";
        if (fa.validation?.minLength) expr += `.min(${fa.validation.minLength})`;
        if (fa.validation?.maxLength) expr += `.max(${fa.validation.maxLength})`;
        zodExpr = expr;
        break;
      }
      default: {
        let expr = "z.string()";
        if (fa.validation?.minLength) expr += `.min(${fa.validation.minLength})`;
        if (fa.validation?.maxLength) expr += `.max(${fa.validation.maxLength})`;
        if (fa.validation?.pattern) expr += `.regex(/${fa.validation.pattern}/)`;
        zodExpr = expr;
      }
    }
    if (!f.required) zodExpr += ".optional()";
    lines.push(`  /** ${f.label} */`);
    lines.push(`  ${f.name}: ${zodExpr},`);
  }
  lines.push("});");
  lines.push("");
  lines.push(`export type ${title}Data = z.infer<typeof ${title}Schema>;`);
  return text(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${title}.zod.ts"`
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-BrpAT1aJ.js.map

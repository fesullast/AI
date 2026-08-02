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
    `// Auto-generated TypeScript types for form: ${form.title} (id: ${formId})`,
    `// Generated at: ${(/* @__PURE__ */ new Date()).toISOString()}`,
    "",
    `export interface ${title}Entry {`
  ];
  for (const f of fields) {
    const fa = f;
    let tsType = "string";
    switch (f.type) {
      case "number":
      case "slider":
      case "spinner":
        tsType = "number";
        break;
      case "checkbox":
        tsType = "string[]";
        break;
      case "date":
        tsType = "string";
        break;
      case "radio":
      case "select":
        if (fa.options?.length) {
          tsType = fa.options.map((o) => JSON.stringify(o)).join(" | ");
        }
        break;
      default:
        tsType = "string";
    }
    const optional = !f.required ? "?" : "";
    lines.push(`  /** ${f.label} */`);
    lines.push(`  ${f.name}${optional}: ${tsType};`);
  }
  lines.push("}");
  lines.push("");
  lines.push(`export interface ${title}ApiResponse {`);
  lines.push("  id: number;");
  lines.push("  formId: number;");
  lines.push(`  data: ${title}Entry;`);
  lines.push("  submittedAt: string;");
  lines.push("  status: 'open' | 'pending_approval' | 'approved' | 'rejected' | 'archived';");
  lines.push("}");
  lines.push("");
  lines.push(`export interface ${title}ListResponse {`);
  lines.push(`  entries: ${title}ApiResponse[];`);
  lines.push("  total: number;");
  lines.push("}");
  return text(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${title}.d.ts"`
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-BLpfrA5H.js.map

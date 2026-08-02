import { e as error, t as text, j as json } from './index-4sqywP0I.js';
import { e as getForm, u as updateForm } from './form-DeWeT82d.js';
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

const DEFAULT_VARS = {
  "--form-primary": "#4f46e5",
  "--form-primary-hover": "#4338ca",
  "--form-primary-text": "#ffffff",
  "--form-bg": "#ffffff",
  "--form-bg2": "#f8fafc",
  "--form-border": "#e2e8f0",
  "--form-text": "#0f172a",
  "--form-text-muted": "#64748b",
  "--form-radius": "8px",
  "--form-shadow": "0 1px 3px rgba(0,0,0,0.06)",
  "--form-font": "inherit"
};
const GET = async ({ params, url, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const def = form.definitionJson;
  const vars = { ...DEFAULT_VARS };
  if (def.primaryColor) vars["--form-primary"] = def.primaryColor;
  if (def.bgColor) vars["--form-bg"] = def.bgColor;
  if (def.bgColor2) vars["--form-bg2"] = def.bgColor2;
  if (def.borderRadius) vars["--form-radius"] = def.borderRadius;
  if (def.customFontName) vars["--form-font"] = `'${def.customFontName}', sans-serif`;
  const format = url.searchParams.get("format") ?? "json";
  if (format === "css") {
    const css = `:root {
${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join("\n")}
}`;
    return text(css, { headers: { "Content-Type": "text/css; charset=utf-8" } });
  }
  return json({ formId, vars, generatedAt: (/* @__PURE__ */ new Date()).toISOString() });
};
const PUT = async ({ params, request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== "admin" && user.role !== "editor") error(403, "Forbidden");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const body = await request.json();
  const def = form.definitionJson;
  if (body["--form-primary"]) def.primaryColor = body["--form-primary"];
  if (body["--form-bg"]) def.bgColor = body["--form-bg"];
  if (body["--form-bg2"]) def.bgColor2 = body["--form-bg2"];
  if (body["--form-radius"]) def.borderRadius = body["--form-radius"];
  await updateForm(formId, { definition: def });
  return json({ ok: true });
};

export { GET, PUT };
//# sourceMappingURL=_server.ts-DFC8k-1B.js.map

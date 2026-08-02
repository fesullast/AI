import { e as error, j as json } from './index-4sqywP0I.js';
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
  const properties = {};
  const required = [];
  for (const f of fields) {
    const fa = f;
    let prop = { title: f.label };
    switch (f.type) {
      case "number":
      case "slider":
      case "spinner": {
        prop = { ...prop, type: "number" };
        if (fa.validation?.min !== void 0) prop["minimum"] = fa.validation.min;
        if (fa.validation?.max !== void 0) prop["maximum"] = fa.validation.max;
        break;
      }
      case "email_input":
        prop = { ...prop, type: "string", format: "email" };
        break;
      case "date":
        prop = { ...prop, type: "string", format: "date" };
        break;
      case "time":
        prop = { ...prop, type: "string", pattern: "^\\d{2}:\\d{2}$" };
        break;
      case "checkbox": {
        prop = {
          ...prop,
          type: "array",
          items: fa.options?.length ? { type: "string", enum: fa.options } : { type: "string" }
        };
        break;
      }
      case "radio":
      case "select": {
        prop = { ...prop, type: "string" };
        if (fa.options?.length) prop["enum"] = fa.options;
        break;
      }
      case "textarea":
      case "text":
      default: {
        prop = { ...prop, type: "string" };
        if (fa.validation?.minLength) prop["minLength"] = fa.validation.minLength;
        if (fa.validation?.maxLength) prop["maxLength"] = fa.validation.maxLength;
        if (fa.validation?.pattern) prop["pattern"] = fa.validation.pattern;
        break;
      }
    }
    properties[f.name] = prop;
    if (f.required) required.push(f.name);
  }
  const schema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    $id: `/forms/${formId}/schema`,
    title: form.title,
    type: "object",
    properties,
    required: required.length > 0 ? required : void 0,
    additionalProperties: false
  };
  return json(schema, {
    headers: { "Content-Disposition": `attachment; filename="form-${formId}.schema.json"` }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-DVXyolSL.js.map

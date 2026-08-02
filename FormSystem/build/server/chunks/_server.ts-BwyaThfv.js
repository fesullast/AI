import { e as error, j as json } from './index-4sqywP0I.js';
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

const GET = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) error(401, "Unauthorized");
  const formId = Number(params.id);
  if (!formId) error(400, "Invalid id");
  const form = await getForm(formId);
  if (!form) error(404, "Form not found");
  const fields = sortedFields(form.definitionJson);
  const baseUrl = "https://example.com";
  const properties = {};
  const required = [];
  for (const f of fields) {
    if (["label", "image", "video", "section_header", "page_break", "html_block", "accordion", "card_group", "static_table", "pdf_view", "qr_display", "formula"].includes(f.type)) continue;
    let schema = { description: f.label };
    switch (f.type) {
      case "number":
        schema = { ...schema, type: "number" };
        break;
      case "date":
        schema = { ...schema, type: "string", format: "date" };
        break;
      case "email_input":
        schema = { ...schema, type: "string", format: "email" };
        break;
      case "checkbox":
        schema = { ...schema, type: "array", items: { type: "string" } };
        break;
      default:
        schema = { ...schema, type: "string" };
    }
    if (f.options?.length) {
      schema["enum"] = f.options;
    }
    properties[f.name] = schema;
    if (f.required) required.push(f.name);
  }
  const spec = {
    openapi: "3.1.0",
    info: {
      title: `${form.title} API`,
      version: "1.0.0",
      description: `Auto-generated OpenAPI spec for form "${form.title}" (id: ${formId})`
    },
    servers: [{ url: baseUrl }],
    paths: {
      [`/api/v1/forms/${formId}/entries`]: {
        get: {
          summary: "回答一覧取得",
          operationId: "listEntries",
          security: [{ ApiKey: [] }],
          parameters: [
            { name: "limit", in: "query", schema: { type: "integer", default: 50 } },
            { name: "offset", in: "query", schema: { type: "integer", default: 0 } }
          ],
          responses: {
            "200": {
              description: "回答一覧",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      entries: { type: "array", items: { $ref: "#/components/schemas/Entry" } },
                      total: { type: "integer" }
                    }
                  }
                }
              }
            },
            "401": { description: "Unauthorized" }
          }
        },
        post: {
          summary: "回答を送信",
          operationId: "submitEntry",
          security: [{ ApiKey: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/EntryInput" }
              }
            }
          },
          responses: {
            "201": { description: "送信成功" },
            "400": { description: "バリデーションエラー" }
          }
        }
      }
    },
    components: {
      securitySchemes: {
        ApiKey: { type: "apiKey", in: "header", name: "X-API-Key" }
      },
      schemas: {
        EntryInput: {
          type: "object",
          properties,
          required: required.length > 0 ? required : void 0
        },
        Entry: {
          type: "object",
          properties: {
            id: { type: "integer" },
            formId: { type: "integer" },
            data: { $ref: "#/components/schemas/EntryInput" },
            submittedAt: { type: "string", format: "date-time" },
            status: { type: "string", enum: ["open", "pending_approval", "approved", "rejected", "archived"] }
          }
        }
      }
    }
  };
  params._accept ?? "";
  return json(spec);
};

export { GET };
//# sourceMappingURL=_server.ts-BwyaThfv.js.map

import { e as error } from './index-4sqywP0I.js';
import { e as getForm } from './form-DeWeT82d.js';
import { l as listEntries } from './entry-BbdOH3B3.js';
import { g as generateCsv, c as csvResponse } from './csv-BUzvU_QM.js';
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
import 'nodemailer';
import './private-CPYbHR4b.js';
import './notification-B9eGA6_R.js';
import 'node:crypto';

function escapeXml(v) {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function generateXls(headers, rows) {
  const cells = (cols, isHeader = false) => cols.map(
    (c) => isHeader ? `<Cell ss:StyleID="h"><Data ss:Type="String">${escapeXml(c)}</Data></Cell>` : `<Cell><Data ss:Type="String">${escapeXml(c)}</Data></Cell>`
  ).join("");
  const xmlRows = [
    `<Row>${cells(headers, true)}</Row>`,
    ...rows.map((r) => `<Row>${cells(r)}</Row>`)
  ].join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="h"><Font ss:Bold="1"/></Style>
  </Styles>
  <Worksheet ss:Name="エントリ">
    <Table>${xmlRows}</Table>
  </Worksheet>
</Workbook>`;
}
let _pseudoCounter = 0;
const _pseudoMap = /* @__PURE__ */ new Map();
function pseudonymize(value) {
  if (!value) return value;
  if (_pseudoMap.has(value)) return _pseudoMap.get(value);
  const id = `ANON_${String(++_pseudoCounter).padStart(4, "0")}`;
  _pseudoMap.set(value, id);
  return id;
}
const PII_FIELD_PATTERNS = /^(name|氏名|full_?name|first_?name|last_?name|email|mail|phone|tel|address|住所|生年月日|birthday)/i;
const GET = async ({ params, url, locals }) => {
  if (locals.user?.role !== "admin") error(403, "Forbidden");
  const formId = Number(params.id);
  const form = await getForm(formId);
  if (!form) error(404, "フォームが見つかりません");
  const format = url.searchParams.get("format") ?? "csv";
  const fieldFilter = url.searchParams.get("fields") ?? "";
  const selectedNames = fieldFilter ? fieldFilter.split(",").map((f) => f.trim()).filter(Boolean) : [];
  const pseudo = url.searchParams.get("pseudo") === "1";
  const filterStatus = url.searchParams.get("status") || void 0;
  const filterDateFrom = url.searchParams.get("dateFrom") || void 0;
  const filterDateTo = url.searchParams.get("dateTo") || void 0;
  const filterSearch = url.searchParams.get("search") || void 0;
  const result = await listEntries({
    formId,
    size: 1e4,
    status: filterStatus,
    dateFrom: filterDateFrom,
    dateTo: filterDateTo,
    search: filterSearch
  });
  let fields = sortedFields(form.definitionJson);
  if (selectedNames.length > 0) {
    fields = fields.filter((f) => selectedNames.includes(f.name));
  }
  const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const baseName = `${form.title}_entries_${dateStr}${pseudo ? "_pseudo" : ""}`;
  _pseudoCounter = 0;
  _pseudoMap.clear();
  function getCellValue(fieldName, v) {
    if (v === void 0 || v === null) return "";
    if (Array.isArray(v)) return v.join("、");
    const s = String(v);
    if (pseudo && PII_FIELD_PATTERNS.test(fieldName)) return pseudonymize(s);
    return s;
  }
  if (format === "xlsx" || format === "xls") {
    const headers = ["ID", "登録日時", "ステータス", ...fields.map((f) => f.label)];
    const rows = result.items.map((item) => [
      String(item.id),
      item.submittedAt.slice(0, 16).replace("T", " "),
      item.status,
      ...fields.map((f) => getCellValue(f.name, item.data[f.name]))
    ]);
    const xml = generateXls(headers, rows);
    return new Response(xml, {
      headers: {
        "Content-Type": "application/vnd.ms-excel; charset=utf-8",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(baseName)}.xls"`
      }
    });
  }
  const csvItems = pseudo ? result.items.map((item) => ({
    ...item,
    data: Object.fromEntries(
      Object.entries(item.data).map(([k, v]) => [k, PII_FIELD_PATTERNS.test(k) ? pseudonymize(String(v ?? "")) : v])
    )
  })) : result.items;
  const csv = generateCsv(fields, csvItems);
  return csvResponse(csv, `${baseName}.csv`);
};

export { GET };
//# sourceMappingURL=_server.ts-D8f3dUwp.js.map

import { asc, desc, eq, and, sql } from 'drizzle-orm';
import { a as formEntries, d as db, q as datagridRowStatus } from './index-CiCsy5kU.js';
import { D as DATAGRID_FORM_SOURCE_DEFAULT_LIMIT, a as DATAGRID_FORM_SOURCE_MAX_LIMIT, G as GRID_META_ENTRY_ID, b as GRID_META_SUBMITTED_AT, c as GRID_STATUS_DONE, d as GRID_STATUS_UPDATED_AT } from './form2-bhg5kxdo.js';

const FIELD_NAME_RE = /^[A-Za-z0-9_-]{1,64}$/;
function escapeLike(v) {
  return v.replace(/[\\%_]/g, (m) => `\\${m}`);
}
function dateNormalizedSql(inner) {
  const dateOnly = `substr(replace(${inner}, 'T', ' '), 1, instr(replace(${inner}, 'T', ' ') || ' ', ' ') - 1)`;
  const d = `replace(replace(${dateOnly}, '/', '-'), '.', '-')`;
  const rest = `substr(${d}, instr(${d}, '-') + 1)`;
  const y = `substr(${d}, 1, instr(${d}, '-') - 1)`;
  const m = `substr(${rest}, 1, instr(${rest}, '-') - 1)`;
  const dd = `substr(${rest}, instr(${rest}, '-') + 1)`;
  const stripped = `substr(replace(replace(replace(replace(replace(${inner}, '-', ''), '/', ''), '.', ''), ' ', ''), ':', ''), 1, 8)`;
  return `CASE WHEN instr(${d}, '-') > 0 AND instr(${rest}, '-') > 0
    THEN printf('%04d%02d%02d', CAST(${y} AS INTEGER), CAST(${m} AS INTEGER), CAST(${dd} AS INTEGER))
    ELSE ${stripped} END`;
}
function normalizeDateValue(v) {
  const m = v.match(/^\s*(\d{1,4})\D+(\d{1,2})\D+(\d{1,2})/);
  if (m) {
    return m[1].padStart(4, "0") + m[2].padStart(2, "0") + m[3].padStart(2, "0");
  }
  return v.replace(/\D/g, "").slice(0, 8);
}
function targetExpr(targetField, valueType) {
  let base;
  if (targetField === GRID_META_ENTRY_ID) {
    base = "id";
  } else if (targetField === GRID_META_SUBMITTED_AT) {
    base = "submitted_at";
  } else {
    if (!FIELD_NAME_RE.test(targetField)) return null;
    base = `json_extract(data_json, '$."${targetField}"')`;
  }
  if (valueType === "number") return sql.raw(`CAST(${base} AS REAL)`);
  if (valueType === "date") return sql.raw(dateNormalizedSql(base));
  return sql.raw(base);
}
function readValue(values, name) {
  if (!name) return "";
  const v = values[name];
  if (v === null || v === void 0) return "";
  if (Array.isArray(v)) return v.length ? String(v[0]) : "";
  return String(v).trim();
}
function buildFilter(f, values) {
  const type = f.valueType ?? "text";
  const norm = (v) => type === "date" ? normalizeDateValue(v) : v;
  const raw = norm(readValue(values, f.sourceField));
  const raw2 = norm(readValue(values, f.sourceField2));
  const empty = f.op === "between" ? raw === "" && raw2 === "" : raw === "";
  if (empty && (f.whenEmpty ?? "skip") === "skip") return void 0;
  const expr = targetExpr(f.targetField, type);
  if (!expr) return null;
  const cast = (v) => type === "number" ? Number(v) : v;
  switch (f.op) {
    case "eq":
      return sql`${expr} = ${cast(raw)}`;
    case "ne":
      return sql`${expr} <> ${cast(raw)}`;
    case "gte":
      return sql`${expr} >= ${cast(raw)}`;
    case "lte":
      return sql`${expr} <= ${cast(raw)}`;
    case "contains":
      return sql`${expr} LIKE ${"%" + escapeLike(raw) + "%"} ESCAPE '\\'`;
    case "between": {
      if (raw !== "" && raw2 !== "") return sql`${expr} BETWEEN ${cast(raw)} AND ${cast(raw2)}`;
      if (raw !== "") return sql`${expr} >= ${cast(raw)}`;
      if (raw2 !== "") return sql`${expr} <= ${cast(raw2)}`;
      return void 0;
    }
    default:
      return null;
  }
}
function toCell(v) {
  if (v === null || v === void 0) return "";
  if (typeof v === "number") return v;
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map((x) => String(x)).join(", ");
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}
function fetchFormSourceRows(src, values = {}, host) {
  const formId = Number(src.formId);
  if (!Number.isInteger(formId) || formId <= 0) return [];
  const limit = Math.min(
    Math.max(1, Math.floor(src.fetchLimit ?? DATAGRID_FORM_SOURCE_DEFAULT_LIMIT)),
    DATAGRID_FORM_SOURCE_MAX_LIMIT
  );
  const order = src.orderDir === "asc" ? asc(formEntries.id) : desc(formEntries.id);
  const conds = [eq(formEntries.formId, formId)];
  for (const f of src.filters ?? []) {
    const frag = buildFilter(f, values);
    if (frag === null) {
      console.error("DataGrid formSource: 不正な参照先項目名のため抽出を中止しました", f.targetField);
      return [];
    }
    if (frag) conds.push(frag);
  }
  const rows = db.select({
    id: formEntries.id,
    dataJson: formEntries.dataJson,
    submittedAt: formEntries.submittedAt
  }).from(formEntries).where(and(...conds)).orderBy(order).limit(limit).all();
  const status = /* @__PURE__ */ new Map();
  if (src.enableStatus && host?.formId && host.fieldName) {
    const st = db.select({
      rowKey: datagridRowStatus.rowKey,
      done: datagridRowStatus.done,
      updatedAt: datagridRowStatus.updatedAt
    }).from(datagridRowStatus).where(and(
      eq(datagridRowStatus.formId, host.formId),
      eq(datagridRowStatus.fieldName, host.fieldName)
    )).all();
    for (const s of st) status.set(s.rowKey, { done: !!s.done, updatedAt: s.updatedAt ?? "" });
  }
  return rows.map((r) => {
    const out = {};
    const data = r.dataJson;
    if (data && typeof data === "object") {
      for (const [k, v] of Object.entries(data)) out[k] = toCell(v);
    }
    out[GRID_META_ENTRY_ID] = r.id;
    out[GRID_META_SUBMITTED_AT] = r.submittedAt ?? "";
    if (src.enableStatus) {
      const s = status.get(r.id);
      out[GRID_STATUS_DONE] = s?.done ? 1 : 0;
      out[GRID_STATUS_UPDATED_AT] = s?.updatedAt ?? "";
    }
    return out;
  });
}
function saveGridRowStatus(host, sourceFormId, changes, userId) {
  if (!changes.length) return 0;
  const d = /* @__PURE__ */ new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const now = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  let saved = 0;
  for (const c of changes) {
    const rowKey = Number(c.rowKey);
    if (!Number.isInteger(rowKey) || rowKey <= 0) continue;
    db.insert(datagridRowStatus).values({
      formId: host.formId,
      fieldName: host.fieldName,
      sourceFormId,
      rowKey,
      done: !!c.done,
      updatedAt: c.done ? now : null,
      updatedBy: userId
    }).onConflictDoUpdate({
      target: [datagridRowStatus.formId, datagridRowStatus.fieldName, datagridRowStatus.rowKey],
      set: {
        done: !!c.done,
        updatedAt: c.done ? now : null,
        updatedBy: userId
      }
    }).run();
    saved++;
  }
  return saved;
}

export { fetchFormSourceRows as f, saveGridRowStatus as s };
//# sourceMappingURL=datagrid-source-VktOCbju.js.map

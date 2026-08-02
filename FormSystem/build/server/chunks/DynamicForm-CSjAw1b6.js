import { aA as bind_props, O as prevent_snippet_stringification, az as attr_style, au as attr, an as escape_html, at as ensure_array_like, av as attr_class, ay as stringify, aD as await_block, am as derived } from './index2-BKG4lILL.js';
import { i as isDisplayOnlyField, g as isAccordionField, h as isCardGroupField, j as isQrDisplayField, k as isHtmlBlockField, l as isStaticTableField, m as isPdfViewField, p as passwordStrengthScore, P as PASSWORD_STRENGTH_LABELS, n as isChoiceField, o as GRID_STATUS_FILTER_LABELS, c as GRID_STATUS_DONE, q as isSignatureField, t as isRichTextField, u as isMatrixField, w as isRankingField, x as isGeolocationField, y as isUnitConvertField, z as isCardChoiceField, A as isSegmentedField, B as isInlineDateField, C as isRangeSliderField, E as isCameraField, F as isCanvasDrawField, H as isScanField, I as isColorPickerField, J as isEmojiPickerField, K as isWeekPickerField, L as isIframeBlockField, M as isLatexBlockField, N as isCodeBlockField, O as isLastModifierField, Q as isTypingTextField, R as isAnimCounterField, f as formMaxWidthCss, G as GRID_META_ENTRY_ID, s as sortedFields } from './form2-bhg5kxdo.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-DmLGXt1v.js';
import { h as html } from './html-CYlEsJIe.js';

BarcodeDisplay[FILENAME] = "src/lib/components/BarcodeDisplay.svelte";
function BarcodeDisplay($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { value, type = "qr", size = 140 } = $$props;
      const BARCODE_LABELS = {
        qr: "QRコード",
        ean13: "EAN-13 / JAN",
        ean8: "EAN-8",
        upca: "UPC-A",
        upce: "UPC-E",
        code39: "Code 39",
        code128: "Code 128",
        itf: "ITF（インタリーブド2of5）",
        nw7: "NW-7（Codabar）",
        pdf417: "PDF417",
        gs1databar: "GS1 DataBar",
        "gs1-128": "GS1-128",
        datamatrix: "DataMatrix"
      };
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      bind_props($$props, { BARCODE_LABELS });
    },
    BarcodeDisplay
  );
}
BarcodeDisplay.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
DynamicForm[FILENAME] = "src/lib/components/DynamicForm.svelte";
function DynamicForm($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        definition,
        values = {},
        errors = {},
        preview = false,
        serverCondRequired = {},
        dbGridData = {},
        conversionSets = {},
        userRole = "input",
        userName = "",
        loggedIn = false,
        formId = null,
        prefillValues = void 0,
        api = void 0
      } = $$props;
      const viewonly = derived(() => definition.mode === "viewonly" || preview);
      const floating = derived(() => definition.controlTheme === "floating");
      const FLOATING_TYPES = /* @__PURE__ */ new Set([
        "text",
        "textarea",
        "number",
        "date",
        "time",
        "email_input",
        "phone",
        "url",
        "select"
      ]);
      const ALWAYS_FLOAT_TYPES = /* @__PURE__ */ new Set(["date", "number", "time"]);
      function isFloatingType(type) {
        return FLOATING_TYPES.has(type);
      }
      function fieldHasValue(field) {
        if (!floating() || !isFloatingType(field.type)) return false;
        if (ALWAYS_FLOAT_TYPES.has(field.type)) return true;
        return !!getValue(field.name);
      }
      const fields = derived(() => sortedFields(definition));
      let pageUrl = "";
      function isCondVisible(field) {
        const cv = field.condVisible;
        if (!cv) return true;
        const { mode, field: targetField, eq } = cv;
        const val = values[targetField];
        if (mode === "field_eq") {
          return String(val ?? "") === (eq ?? "");
        }
        if (mode === "field_not_empty") {
          if (Array.isArray(val)) return val.length > 0;
          return String(val ?? "").trim() !== "";
        }
        return true;
      }
      function isRequired(field) {
        if (field.required) return true;
        const cr = field.condReq;
        if (!cr) return false;
        const mode = cr.mode ?? "field_eq";
        switch (mode) {
          case "field_eq": {
            const c = cr;
            return String(values[c.field] ?? "") === c.eq;
          }
          case "expr": {
            try {
              const fn = new Function("values", `"use strict"; return !!(${cr.expr})`);
              return Boolean(fn(values));
            } catch {
              return false;
            }
          }
          case "user_role":
          case "db_exists":
            return serverCondRequired[field.name] ?? false;
        }
        return false;
      }
      function getValue(name) {
        const v = values[name];
        return v !== void 0 && v !== null ? String(v) : "";
      }
      function getChecked(name, option) {
        const v = values[name];
        return Array.isArray(v) ? v.includes(option) : false;
      }
      let treeExpanded = {};
      function isExpanded(fieldName, nodeValue, expandAll = false) {
        if (expandAll) return true;
        return treeExpanded[`${fieldName}::${nodeValue}`] ?? false;
      }
      function getGridRows(fieldName) {
        const fetched = dgFetched[fieldName];
        if (fetched) return fetched;
        const v = values[fieldName];
        if (typeof v === "string" && v.trim().startsWith("[")) {
          try {
            return JSON.parse(v);
          } catch {
          }
        }
        const dbData = dbGridData[fieldName];
        if (dbData && typeof dbData === "string" && dbData.trim().startsWith("[")) {
          try {
            return JSON.parse(dbData);
          } catch {
          }
        }
        return [];
      }
      function setGridRows(fieldName, rows) {
        values = { ...values, [fieldName]: JSON.stringify(rows) };
      }
      function updateGridCell(field, rowIdx, colName, value) {
        const rows = [...getGridRows(field.name)];
        rows[rowIdx] = { ...rows[rowIdx], [colName]: value };
        setGridRows(field.name, rows);
      }
      let dgSort = {};
      function getSortedRows(fieldName, rows) {
        const s = dgSort[fieldName];
        if (!s) return rows;
        return [...rows].sort((a, b) => {
          const av = a[s.col] ?? "";
          const bv = b[s.col] ?? "";
          const cmp = String(av).localeCompare(String(bv), "ja", { numeric: true });
          return s.dir === "asc" ? cmp : -cmp;
        });
      }
      let dgFilter = {};
      function getFilteredSortedRows(field) {
        let rows = getGridRows(field.name);
        const q = (dgFilter[field.name] ?? "").toLowerCase().trim();
        if (q) {
          rows = rows.filter((row) => (field.columns ?? []).some((col) => String(row[col.name] ?? "").toLowerCase().includes(q)));
        }
        return getSortedRows(field.name, rows);
      }
      let dgFetched = {};
      let dgLoading = {};
      let dgError = {};
      let dgStatusEdit = {};
      let dgStatusSaving = {};
      let dgStatusMsg = {};
      let dgStatusFilter = {};
      const canEditStatus = derived(() => loggedIn && formId != null);
      function statusFilterOf(field) {
        return dgStatusFilter[field.name] ?? field.formSource?.defaultStatusFilter ?? "all";
      }
      function setStatusFilter(field, v) {
        dgStatusFilter = { ...dgStatusFilter, [field.name]: v };
        dgPage = { ...dgPage, [field.name]: 0 };
      }
      function rowDone(field, row) {
        const key = Number(row[GRID_META_ENTRY_ID]);
        const edit = dgStatusEdit[field.name]?.[key];
        if (edit !== void 0) return edit;
        return Number(row[GRID_STATUS_DONE]) === 1;
      }
      function isRowDirty(field, row) {
        const key = Number(row[GRID_META_ENTRY_ID]);
        const edit = dgStatusEdit[field.name]?.[key];
        return edit !== void 0 && edit !== (Number(row[GRID_STATUS_DONE]) === 1);
      }
      function dirtyChanges(field) {
        const edits = dgStatusEdit[field.name] ?? {};
        const rows = getGridRows(field.name);
        const out = [];
        for (const row of rows) {
          const key = Number(row[GRID_META_ENTRY_ID]);
          const e = edits[key];
          if (e === void 0) continue;
          if (e === (Number(row[GRID_STATUS_DONE]) === 1)) continue;
          out.push({ rowKey: key, done: e });
        }
        return out;
      }
      let dgPage = {};
      function gridPageSize(field) {
        const n = field.maxRows ?? 0;
        return n > 0 ? n : 20;
      }
      function gridPageCount(field, total) {
        return Math.max(1, Math.ceil(total / gridPageSize(field)));
      }
      function currentGridPage(field, total) {
        const p = dgPage[field.name] ?? 0;
        return Math.min(Math.max(0, p), gridPageCount(field, total) - 1);
      }
      function pagedGridRows(field, rows) {
        const size = gridPageSize(field);
        const start = currentGridPage(field, rows.length) * size;
        return rows.slice(start, start + size);
      }
      let searchTexts = {};
      let searchOpen = {};
      function getSearchText(name) {
        return searchTexts[name] ?? "";
      }
      function getFilteredItems(field) {
        const q = getSearchText(field.name).toLowerCase();
        const min = field.minSearchChars ?? 1;
        if (q.length < min) return [];
        return (field.searchItems ?? []).filter((item) => item.label.toLowerCase().includes(q) || item.value.toLowerCase().includes(q));
      }
      function getVideoEmbed(url) {
        if (!url) return null;
        const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([^&?/]+)/);
        if (ytMatch) return {
          type: "youtube",
          src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
        };
        const vmMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        if (vmMatch) return {
          type: "vimeo",
          src: `https://player.vimeo.com/video/${vmMatch[1]}`
        };
        if (url.match(/\.(mp4|webm|ogg)(\?|$)/i)) return { type: "direct", src: url };
        return null;
      }
      function btnStyles(variant, color) {
        const c = color || "#4f46e5";
        if (variant === "outline") return `border:2px solid ${c};color:${c};background:transparent;`;
        if (variant === "ghost") return `border:none;color:${c};background:transparent;`;
        return `background:${c};color:#fff;border:none;`;
      }
      const TEXT_SIZES = {
        h1: "2rem",
        h2: "1.5rem",
        h3: "1.2rem",
        caption: "0.8rem"
      };
      function isFieldVisible(field) {
        const rv = field.roleVisibility;
        if (!rv?.visibleRoles?.length) return true;
        return rv.visibleRoles.includes(userRole) || userRole === "admin";
      }
      function isFieldEditable(field) {
        if (viewonly()) return false;
        const rv = field.roleVisibility;
        if (rv?.editableRoles?.length && !rv.editableRoles.includes(userRole) && userRole !== "admin") return false;
        const cr = field.condReadonly;
        if (cr) {
          switch (cr.mode) {
            case "field_eq":
              if (cr.field && String(values[cr.field] ?? "") === (cr.eq ?? "")) return false;
              break;
            case "converted_eq":
              if (cr.field && getConvertedValue(cr.field) === (cr.eq ?? "")) return false;
              break;
            case "condreq_met":
              if (isRequired(field)) return false;
              break;
          }
        }
        const cd = field.condDisabled;
        if (cd) {
          if (cd.mode === "field_eq" && cd.field && String(values[cd.field] ?? "") === (cd.eq ?? "")) return false;
          if (cd.mode === "field_not_empty" && cd.field) {
            const v = values[cd.field];
            if (Array.isArray(v) ? v.length > 0 : String(v ?? "").trim() !== "") return false;
          }
        }
        return true;
      }
      function applyDisplayFormat(raw, fmt) {
        if (!fmt || !fmt.type || fmt.type === "none") return String(raw ?? "");
        const s = String(raw ?? "");
        const n = parseFloat(s);
        switch (fmt.type) {
          case "date_ymd": {
            const d = new Date(s);
            if (isNaN(d.getTime())) return s;
            return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
          }
          case "date_ymdhm": {
            const d = new Date(s);
            if (isNaN(d.getTime())) return s;
            return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
          }
          case "currency_jpy":
            return isNaN(n) ? s : `¥${Math.round(n).toLocaleString("ja-JP")}`;
          case "currency_usd":
            return isNaN(n) ? s : `$${n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
          case "number_comma":
            return isNaN(n) ? s : n.toLocaleString("ja-JP");
          case "decimal":
            return isNaN(n) ? s : n.toFixed(fmt.decimalPlaces ?? 2);
          case "percent":
            return isNaN(n) ? s : `${n.toFixed(fmt.decimalPlaces ?? 1)}%`;
          default:
            return (fmt.prefix ?? "") + s + (fmt.suffix ?? "");
        }
      }
      let activeTabIdx = {};
      function getConvertedValue(fieldName) {
        const field = fields().find((f) => f.name === fieldName);
        const raw = getValue(fieldName);
        if (field?.resultMapRef) {
          const map = conversionSets[field.resultMapRef];
          if (map?.length) {
            const entry = map.find((m) => m.from === raw);
            return entry ? entry.to : raw;
          }
        }
        if (field?.resultMap?.length) {
          const entry = field.resultMap.find((m) => m.from === raw);
          return entry ? entry.to : raw;
        }
        return raw;
      }
      function resolveLabelVars(text) {
        if (!text || !text.includes("{")) return text;
        const now = /* @__PURE__ */ new Date();
        const p2 = (n) => String(n).padStart(2, "0");
        const dateStr = `${now.getFullYear()}/${p2(now.getMonth() + 1)}/${p2(now.getDate())}`;
        const datetimeStr = `${dateStr} ${p2(now.getHours())}:${p2(now.getMinutes())}`;
        const weekdays = ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"];
        const hostname = typeof window !== "undefined" ? window.location.hostname : "";
        return text.replace(/\{username\}/g, userName || "（未ログイン）").replace(/\{hostname\}/g, hostname).replace(/\{date\}/g, dateStr).replace(/\{datetime\}/g, datetimeStr).replace(/\{weekday\}/g, weekdays[now.getDay()]).replace(/\{field:([^}]+)\}/g, (_, name) => getValue(name)).replace(/\{converted:([^}]+)\}/g, (_, name) => getConvertedValue(name));
      }
      function evalExprLabel(expr) {
        if (!expr) return "";
        try {
          const resolved = expr.replace(/\{([^}]+)\}/g, (_, name) => {
            const v = values[name];
            return v !== void 0 && v !== null ? JSON.stringify(v) : '""';
          });
          const fn = new Function("values", `"use strict"; try { return String(${resolved}); } catch(e){ return ''; }`);
          return String(fn(values) ?? "");
        } catch {
          return "";
        }
      }
      let tooltipOpen = null;
      let dynamicOptions = {};
      function parseOpt(opt) {
        const idx = opt.indexOf("|");
        if (idx === -1) return { label: opt, value: opt };
        return { label: opt.slice(0, idx), value: opt.slice(idx + 1) };
      }
      function effectiveOptions(field) {
        const dyn = dynamicOptions[field.name];
        if (dyn) return dyn.map(parseOpt);
        return (field.options ?? []).map((v) => ({ label: v, value: v }));
      }
      let localErrors = {};
      let lookupQuery = {};
      let lookupResults = {};
      let lookupOpen = {};
      const pages = derived(() => {
        const result = [[]];
        for (const f of fields()) {
          if (f.type === "page_break") {
            result.push([]);
          } else {
            result[result.length - 1].push(f);
          }
        }
        return result;
      });
      const pageBreaks = derived(() => fields().filter((f) => f.type === "page_break"));
      const totalPages = derived(() => pages().length);
      let currentPage = 0;
      const isMultiPage = derived(() => totalPages() > 1);
      const displayFields = derived(() => {
        const def = definition;
        if (!def.randomizeFields) return fields();
        const poolTypes = /* @__PURE__ */ new Set(["page_break", "section_header", "label"]);
        const pool = fields().filter((f) => !poolTypes.has(f.type));
        const poolSet = new Set(pool);
        const rest = fields().filter((f) => !poolSet.has(f));
        const count = typeof def.randomizeFields === "object" ? def.randomizeFields.count ?? pool.length : pool.length;
        const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, count);
        return [...rest, ...shuffled];
      });
      const visibleFields = derived(() => isMultiPage() ? pages()[currentPage] : displayFields().filter((f) => f.type !== "page_break"));
      function getEffectiveOptions(field) {
        const cascade = field.cascadeOptions;
        if (cascade) {
          const parentVal = String(values[cascade.parentField] ?? "");
          const mapped = cascade.map[parentVal];
          if (mapped) return mapped.map((v) => ({ label: v, value: v }));
        }
        return effectiveOptions(field);
      }
      let realtimeErrors = {};
      let warnings = {};
      let imagePreviews = {};
      let dragOver = {};
      function rangePair(fieldName, f) {
        const v = getValue(fieldName);
        const min = f.min ?? 0, max = f.max ?? 100;
        if (v && v.includes(",")) {
          const [a, b] = v.split(",").map(Number);
          if (!isNaN(a) && !isNaN(b)) return [a, b];
        }
        return [f.defaultMin ?? min, f.defaultMax ?? max];
      }
      let calView = {};
      function curCalMonth(fieldName, selected) {
        if (calView[fieldName]) return calView[fieldName];
        if (selected && /^\d{4}-\d{2}/.test(selected)) return selected.slice(0, 7);
        const now = /* @__PURE__ */ new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      }
      function buildCalendar(fieldName, selected) {
        const ym = curCalMonth(fieldName, selected);
        const [y, m] = ym.split("-").map(Number);
        const first = new Date(y, m - 1, 1);
        const daysInMonth = new Date(y, m, 0).getDate();
        const cells = [];
        for (let i = 0; i < first.getDay(); i++) cells.push("");
        for (let d = 1; d <= daysInMonth; d++) {
          cells.push(`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
        }
        return { title: `${y}年${m}月`, cells };
      }
      let scanActive = {};
      let scanError = {};
      let acText = {};
      let acOpen = {};
      let acIdx = {};
      function getAcSuggestions(field) {
        const q = (acText[field.name] ?? "").toLowerCase();
        if (!q) return [];
        const suggestions = field.suggestions ?? [];
        return suggestions.filter((s) => s.toLowerCase().includes(q)).slice(0, 8);
      }
      const PREFECTURES = [
        "北海道",
        "青森県",
        "岩手県",
        "宮城県",
        "秋田県",
        "山形県",
        "福島県",
        "茨城県",
        "栃木県",
        "群馬県",
        "埼玉県",
        "千葉県",
        "東京都",
        "神奈川県",
        "新潟県",
        "富山県",
        "石川県",
        "福井県",
        "山梨県",
        "長野県",
        "岐阜県",
        "静岡県",
        "愛知県",
        "三重県",
        "滋賀県",
        "京都府",
        "大阪府",
        "兵庫県",
        "奈良県",
        "和歌山県",
        "鳥取県",
        "島根県",
        "岡山県",
        "広島県",
        "山口県",
        "徳島県",
        "香川県",
        "愛媛県",
        "高知県",
        "福岡県",
        "佐賀県",
        "長崎県",
        "熊本県",
        "大分県",
        "宮崎県",
        "鹿児島県",
        "沖縄県"
      ];
      const PREF_CITIES = {
        "北海道": ["札幌市", "函館市", "旭川市", "帯広市", "釧路市"],
        "青森県": ["青森市", "弘前市", "八戸市"],
        "岩手県": ["盛岡市", "花巻市", "一関市"],
        "宮城県": ["仙台市", "石巻市", "大崎市"],
        "秋田県": ["秋田市", "横手市", "大仙市"],
        "山形県": ["山形市", "鶴岡市", "酒田市"],
        "福島県": ["福島市", "郡山市", "いわき市"],
        "茨城県": ["水戸市", "つくば市", "日立市"],
        "栃木県": ["宇都宮市", "小山市", "栃木市"],
        "群馬県": ["前橋市", "高崎市", "伊勢崎市"],
        "埼玉県": ["さいたま市", "川口市", "越谷市"],
        "千葉県": ["千葉市", "船橋市", "松戸市"],
        "東京都": ["新宿区", "渋谷区", "千代田区", "港区", "中央区"],
        "神奈川県": ["横浜市", "川崎市", "相模原市"],
        "新潟県": ["新潟市", "長岡市", "上越市"],
        "富山県": ["富山市", "高岡市", "射水市"],
        "石川県": ["金沢市", "白山市", "小松市"],
        "福井県": ["福井市", "坂井市", "越前市"],
        "山梨県": ["甲府市", "富士吉田市", "南アルプス市"],
        "長野県": ["長野市", "松本市", "上田市"],
        "岐阜県": ["岐阜市", "大垣市", "各務原市"],
        "静岡県": ["静岡市", "浜松市", "沼津市"],
        "愛知県": ["名古屋市", "豊田市", "岡崎市"],
        "三重県": ["津市", "四日市市", "伊勢市"],
        "滋賀県": ["大津市", "草津市", "長浜市"],
        "京都府": ["京都市", "宇治市", "亀岡市"],
        "大阪府": ["大阪市", "堺市", "東大阪市"],
        "兵庫県": ["神戸市", "姫路市", "西宮市"],
        "奈良県": ["奈良市", "橿原市", "生駒市"],
        "和歌山県": ["和歌山市", "田辺市", "橋本市"],
        "鳥取県": ["鳥取市", "米子市", "倉吉市"],
        "島根県": ["松江市", "出雲市", "浜田市"],
        "岡山県": ["岡山市", "倉敷市", "津山市"],
        "広島県": ["広島市", "福山市", "呉市"],
        "山口県": ["山口市", "下関市", "宇部市"],
        "徳島県": ["徳島市", "鳴門市", "阿南市"],
        "香川県": ["高松市", "丸亀市", "坂出市"],
        "愛媛県": ["松山市", "今治市", "新居浜市"],
        "高知県": ["高知市", "南国市", "四万十市"],
        "福岡県": ["福岡市", "北九州市", "久留米市"],
        "佐賀県": ["佐賀市", "唐津市", "鳥栖市"],
        "長崎県": ["長崎市", "佐世保市", "諫早市"],
        "熊本県": ["熊本市", "八代市", "天草市"],
        "大分県": ["大分市", "別府市", "中津市"],
        "宮崎県": ["宮崎市", "都城市", "延岡市"],
        "鹿児島県": ["鹿児島市", "霧島市", "薩摩川内市"],
        "沖縄県": ["那覇市", "沖縄市", "うるま市"]
      };
      function getRepeatRows(fieldName) {
        const v = values[fieldName];
        if (typeof v === "string" && v.trim().startsWith("[")) {
          try {
            return JSON.parse(v);
          } catch {
          }
        }
        if (Array.isArray(v)) return v;
        return [];
      }
      function setRepeatRows(fieldName, rows) {
        values = { ...values, [fieldName]: JSON.stringify(rows) };
      }
      function updateRepeatCell(fieldName, rowIdx, colName, val) {
        const rows = [...getRepeatRows(fieldName)];
        rows[rowIdx] = { ...rows[rowIdx], [colName]: val };
        setRepeatRows(fieldName, rows);
      }
      let repeatDrafts = {};
      let repeatBusy = {};
      let repeatError = {};
      function getRepeatDraft(name) {
        return repeatDrafts[name] ?? {};
      }
      function updateRepeatDraft(name, col, val) {
        repeatDrafts = {
          ...repeatDrafts,
          [name]: { ...getRepeatDraft(name), [col]: val }
        };
      }
      function isRepeatDraftEmpty(name) {
        return !Object.values(getRepeatDraft(name)).some((v) => v !== "" && v != null);
      }
      const formMaxWidth = derived(() => formMaxWidthCss(definition));
      const formCentered = derived(() => !!formMaxWidth() && formMaxWidth() !== "none" && (definition.layout?.center ?? true));
      function treeNodes($$renderer3, nodes, fieldName, multi, expandAll, depth) {
        validate_snippet_args($$renderer3);
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(nodes);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let node = each_array[$$index];
          $$renderer3.push(`<div class="tree-node svelte-xaj1ab"${attr_style("", { "padding-left": `${stringify(depth * 1.25 + 0.25)}rem` })}>`);
          push_element($$renderer3, "div", 1874, 4);
          $$renderer3.push(`<div class="tree-row svelte-xaj1ab">`);
          push_element($$renderer3, "div", 1875, 6);
          if (node.children?.length) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<button type="button" class="tree-toggle svelte-xaj1ab">`);
            push_element($$renderer3, "button", 1877, 10);
            $$renderer3.push(`${escape_html(isExpanded(fieldName, node.value, expandAll) ? "▼" : "▶")}</button>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
            $$renderer3.push(`<span class="tree-spacer svelte-xaj1ab">`);
            push_element($$renderer3, "span", 1882, 10);
            $$renderer3.push(`</span>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--> <label class="tree-label svelte-xaj1ab">`);
          push_element($$renderer3, "label", 1884, 8);
          $$renderer3.push(`<input${attr("type", multi ? "checkbox" : "radio")}${attr("name", fieldName)}${attr("value", node.value)}${attr(
            "checked",
            multi ? getChecked(fieldName, node.value) : getValue(fieldName) === node.value,
            true
          )}${attr("disabled", !isFieldEditable(fields().find((f) => f.name === fieldName)), true)} class="svelte-xaj1ab"/>`);
          push_element($$renderer3, "input", 1885, 10);
          pop_element();
          $$renderer3.push(` ${escape_html(node.label)}</label>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` `);
          if (isExpanded(fieldName, node.value, expandAll) && node.children?.length) {
            $$renderer3.push("<!--[0-->");
            treeNodes($$renderer3, node.children, fieldName, multi, expandAll, depth + 1);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer3.push(`<!--]-->`);
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        prevent_snippet_stringification(treeNodes);
        if (definition.logoUrl) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="form-logo svelte-xaj1ab"${attr_style("", { "text-align": definition.logoAlign ?? "left" })}>`);
          push_element($$renderer3, "div", 1906, 2);
          $$renderer3.push(`<img${attr("src", definition.logoUrl)} alt="ロゴ" class="logo-img svelte-xaj1ab"/>`);
          push_element($$renderer3, "img", 1907, 4);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.fullscreenMode || definition.kioskMode) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="form-overlay-controls no-print svelte-xaj1ab">`);
          push_element($$renderer3, "div", 1925, 2);
          $$renderer3.push(`<button type="button" class="btn-overlay svelte-xaj1ab">`);
          push_element($$renderer3, "button", 1926, 4);
          $$renderer3.push(`${escape_html("⛶ 全画面表示")}</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.adminToolbar && preview) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="admin-toolbar no-print svelte-xaj1ab">`);
          push_element($$renderer3, "div", 1934, 2);
          $$renderer3.push(`<span class="atb-label svelte-xaj1ab">`);
          push_element($$renderer3, "span", 1935, 4);
          $$renderer3.push(`管理者ツールバー</span>`);
          pop_element();
          $$renderer3.push(` <span class="atb-item svelte-xaj1ab">`);
          push_element($$renderer3, "span", 1936, 4);
          $$renderer3.push(`フォントサイズ: ${escape_html(getComputedStyle(document.documentElement).fontSize)}</span>`);
          pop_element();
          $$renderer3.push(` <span class="atb-item svelte-xaj1ab">`);
          push_element($$renderer3, "span", 1937, 4);
          $$renderer3.push(`幅: <span id="atb-width" class="svelte-xaj1ab">`);
          push_element($$renderer3, "span", 1937, 30);
          $$renderer3.push(`</span>`);
          pop_element();
          $$renderer3.push(`</span>`);
          pop_element();
          $$renderer3.push(` <button type="button" class="atb-btn svelte-xaj1ab">`);
          push_element($$renderer3, "button", 1938, 4);
          $$renderer3.push(`計測</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.printSettings?.showPrintButton) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="print-bar no-print svelte-xaj1ab">`);
          push_element($$renderer3, "div", 1943, 2);
          $$renderer3.push(`<button type="button" class="print-btn svelte-xaj1ab">`);
          push_element($$renderer3, "button", 1944, 4);
          $$renderer3.push(`🖨 ${escape_html(definition.printSettings.printLabel ?? "印刷")}</button>`);
          pop_element();
          $$renderer3.push(` <button type="button" class="print-btn print-btn-secondary svelte-xaj1ab">`);
          push_element($$renderer3, "button", 1947, 4);
          $$renderer3.push(`🖨 プリンタ選択</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (isMultiPage()) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="stepper no-print svelte-xaj1ab" aria-label="進行状況">`);
          push_element($$renderer3, "div", 1955, 2);
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(Array(totalPages()));
          for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
            each_array_1[i];
            $$renderer3.push(`<button type="button"${attr_class("step-item svelte-xaj1ab", void 0, {
              "step-done": i < currentPage,
              "step-active": i === currentPage
            })}${attr("aria-current", i === currentPage ? "step" : void 0)}>`);
            push_element($$renderer3, "button", 1957, 6);
            $$renderer3.push(`<span class="step-circle svelte-xaj1ab">`);
            push_element($$renderer3, "span", 1965, 8);
            if (i < currentPage) {
              $$renderer3.push("<!--[0-->");
              $$renderer3.push(`✓`);
            } else {
              $$renderer3.push("<!--[-1-->");
              $$renderer3.push(`${escape_html(i + 1)}`);
            }
            $$renderer3.push(`<!--]--></span>`);
            pop_element();
            $$renderer3.push(` <span class="step-label svelte-xaj1ab">`);
            push_element($$renderer3, "span", 1968, 8);
            $$renderer3.push(`${escape_html(pageBreaks()[i]?.nextLabel ? `ステップ ${i + 1}` : `ステップ ${i + 1}`)}</span>`);
            pop_element();
            $$renderer3.push(`</button>`);
            pop_element();
            $$renderer3.push(` `);
            if (i < totalPages() - 1) {
              $$renderer3.push("<!--[0-->");
              $$renderer3.push(`<div${attr_class("step-connector svelte-xaj1ab", void 0, { "step-connector-done": i < currentPage })}>`);
              push_element($$renderer3, "div", 1973, 8);
              $$renderer3.push(`</div>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
          $$renderer3.push(` <div class="page-nav no-print svelte-xaj1ab" aria-label="ページナビゲーション" data-testid="page-nav">`);
          push_element($$renderer3, "div", 1978, 2);
          $$renderer3.push(`<span class="page-indicator svelte-xaj1ab">`);
          push_element($$renderer3, "span", 1979, 4);
          $$renderer3.push(`ステップ ${escape_html(currentPage + 1)} / ${escape_html(totalPages())}</span>`);
          pop_element();
          $$renderer3.push(` <div class="page-nav-btns svelte-xaj1ab">`);
          push_element($$renderer3, "div", 1980, 4);
          {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (currentPage < totalPages() - 1) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<button type="button" class="page-btn page-btn-next svelte-xaj1ab" data-testid="page-next">`);
            push_element($$renderer3, "button", 1987, 8);
            $$renderer3.push(`${escape_html(pageBreaks()[currentPage]?.nextLabel ?? "次へ")}</button>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.customFontUrl) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<style class="svelte-xaj1ab">
    @font-face {{
      font-family: '{(definition as any).customFontName ?? "CustomFont"}';
      src: url('{(definition as any).customFontUrl}');
    }}
  </style>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.customCss) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<style class="svelte-xaj1ab">{(definition as any).customCss}</style>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div${attr_class("form-body svelte-xaj1ab", void 0, {
          "theme-floating": floating(),
          "grid-single": definition.gridLayout === "1",
          "grid-two": definition.gridLayout === "2",
          "print-single": definition.printSettings?.singleColumn,
          "shadow-sm": definition.shadowStyle === "sm",
          "shadow-md": definition.shadowStyle === "md",
          "shadow-lg": definition.shadowStyle === "lg",
          "anim-fade": definition.fieldAnimation === "fade",
          "anim-slide": definition.fieldAnimation === "slide",
          "anim-bounce": definition.fieldAnimation === "bounce",
          "trans-slow": definition.transitionSpeed === "slow",
          "trans-fast": definition.transitionSpeed === "fast",
          "kiosk-mode": definition.kioskMode,
          "signage-mode": definition.signageMode,
          "dark-mode": definition.colorMode === "dark"
        })}${attr_style("", {
          background: definition.gradientBg || (definition.background?.gradient ?? definition.background?.color ?? definition.bgColor) || void 0,
          "background-image": definition.background?.imageUrl ? `url('${definition.background.imageUrl}')` : void 0,
          "--bp": `${definition.responsiveBreakpoint ?? 640}px`,
          "--form-primary": definition.primaryColor || void 0,
          "--form-radius": definition.borderRadius !== void 0 ? `${definition.borderRadius}px` : void 0,
          "font-family": definition.customFontName ? `'${definition.customFontName}', sans-serif` : void 0,
          "background-size": definition.background?.imageUrl ? "cover" : void 0,
          "background-position": definition.background?.imageUrl ? "center" : void 0,
          "max-width": formMaxWidth(),
          "margin-inline": formCentered() ? "auto" : void 0
        })}>`);
        push_element($$renderer3, "div", 2009, 0);
        $$renderer3.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(visibleFields());
        for (let $$index_37 = 0, $$length = each_array_2.length; $$index_37 < $$length; $$index_37++) {
          let field = each_array_2[$$index_37];
          if (isFieldVisible(field) && isCondVisible(field)) {
            $$renderer3.push("<!--[0-->");
            const rowStart = (field.row ?? field.order) + 1;
            const rowEnd = rowStart + (field.rowSpan ?? 1);
            $$renderer3.push(`<div${attr_class("field-group svelte-xaj1ab", void 0, {
              "has-error": !!(errors[field.name] || localErrors[field.name]),
              "display-field": isDisplayOnlyField(field),
              "floating-ok": floating() && isFloatingType(field.type),
              "has-value": fieldHasValue(field)
            })}${attr("data-testid", `field-${field.name}`)}${attr("data-field-type", field.type)}${attr_style("", {
              "grid-column": `${stringify(field.col ?? 1)} / span ${stringify(field.colSpan ?? 12)}`,
              "grid-row": `${stringify(rowStart)} / ${stringify(rowEnd)}`,
              "margin-left": field.offsetX ? `${field.offsetX}px` : void 0,
              "margin-top": field.offsetY ? `${field.offsetY}px` : void 0,
              background: field.bgColor || void 0,
              "border-radius": field.bgColor ? "6px" : void 0,
              padding: field.bgColor ? "0.5rem" : void 0,
              "--lc": field.labelColor || void 0,
              "--lw": field.labelBold ? "bold" : void 0,
              "--li": field.labelItalic ? "italic" : void 0,
              "--ic": field.inputColor || void 0,
              "--iw": field.inputBold ? "bold" : void 0,
              "--ii": field.inputItalic ? "italic" : void 0
            })}>`);
            push_element($$renderer3, "div", 2040, 4);
            if (field.type === "section_header") {
              $$renderer3.push("<!--[0-->");
              const shf = field;
              $$renderer3.push(`<div${attr_class("section-header svelte-xaj1ab", void 0, { "section-divider": shf.showDivider !== false })}>`);
              push_element($$renderer3, "div", 2067, 8);
              $$renderer3.push(`<h3 class="section-header-title svelte-xaj1ab">`);
              push_element($$renderer3, "h3", 2068, 10);
              if (shf.icon) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="section-icon svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2069, 26);
                $$renderer3.push(`${escape_html(shf.icon)}</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> ${escape_html(field.label)}</h3>`);
              pop_element();
              $$renderer3.push(` `);
              if (shf.subtitle) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="section-header-sub svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2072, 28);
                $$renderer3.push(`${escape_html(shf.subtitle)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "label") {
              $$renderer3.push("<!--[1-->");
              const lf = field;
              const labelText = resolveLabelVars(lf.label);
              const subText = lf.fieldRef ? getValue(lf.fieldRef) : lf.exprLabel ? evalExprLabel(lf.exprLabel) : lf.text ? resolveLabelVars(lf.text) : null;
              const barcodeVal = lf.barcodeType ? getValue(lf.barcodeSource ?? lf.fieldRef ?? "") : null;
              $$renderer3.push(`<div${attr_class("label-block svelte-xaj1ab", void 0, { "divider": lf.divider })}${attr_style("", { "text-align": lf.align ?? "left" })}>`);
              push_element($$renderer3, "div", 2086, 8);
              if (lf.textStyle === "h1") {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<h1 class="svelte-xaj1ab"${attr_style("", {
                  "font-size": lf.labelSize ? `${lf.labelSize}px` : TEXT_SIZES.h1,
                  color: lf.textColor || void 0,
                  "font-weight": lf.bold ? "bold" : void 0,
                  "font-style": lf.italic ? "italic" : void 0
                })}>`);
                push_element($$renderer3, "h1", 2088, 12);
                $$renderer3.push(`${escape_html(labelText)}</h1>`);
                pop_element();
              } else if (lf.textStyle === "h2") {
                $$renderer3.push("<!--[1-->");
                $$renderer3.push(`<h2 class="svelte-xaj1ab"${attr_style("", {
                  "font-size": lf.labelSize ? `${lf.labelSize}px` : TEXT_SIZES.h2,
                  color: lf.textColor || void 0,
                  "font-weight": lf.bold ? "bold" : void 0,
                  "font-style": lf.italic ? "italic" : void 0
                })}>`);
                push_element($$renderer3, "h2", 2093, 12);
                $$renderer3.push(`${escape_html(labelText)}</h2>`);
                pop_element();
              } else if (lf.textStyle === "h3") {
                $$renderer3.push("<!--[2-->");
                $$renderer3.push(`<h3 class="svelte-xaj1ab"${attr_style("", {
                  "font-size": lf.labelSize ? `${lf.labelSize}px` : TEXT_SIZES.h3,
                  color: lf.textColor || void 0,
                  "font-weight": lf.bold ? "bold" : void 0,
                  "font-style": lf.italic ? "italic" : void 0
                })}>`);
                push_element($$renderer3, "h3", 2098, 12);
                $$renderer3.push(`${escape_html(labelText)}</h3>`);
                pop_element();
              } else if (lf.textStyle === "caption") {
                $$renderer3.push("<!--[3-->");
                $$renderer3.push(`<p class="caption svelte-xaj1ab"${attr_style("", {
                  "font-size": lf.labelSize ? `${lf.labelSize}px` : TEXT_SIZES.caption,
                  color: lf.textColor || void 0,
                  "font-weight": lf.bold ? "bold" : void 0,
                  "font-style": lf.italic ? "italic" : void 0
                })}>`);
                push_element($$renderer3, "p", 2103, 12);
                $$renderer3.push(`${escape_html(labelText)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<p class="svelte-xaj1ab"${attr_style("", {
                  "font-size": lf.labelSize ? `${lf.labelSize}px` : void 0,
                  color: lf.textColor || void 0,
                  "font-weight": lf.bold ? "bold" : void 0,
                  "font-style": lf.italic ? "italic" : void 0
                })}>`);
                push_element($$renderer3, "p", 2108, 12);
                $$renderer3.push(`${escape_html(labelText)}</p>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--> `);
              if (subText) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="label-sub svelte-xaj1ab"${attr_style("", { "font-size": lf.inputSize ? `${lf.inputSize}px` : void 0 })}>`);
                push_element($$renderer3, "p", 2113, 23);
                $$renderer3.push(`${escape_html(subText)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (lf.barcodeType && barcodeVal) {
                $$renderer3.push("<!--[0-->");
                BarcodeDisplay($$renderer3, { value: barcodeVal, type: lf.barcodeType });
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "image") {
              $$renderer3.push("<!--[2-->");
              const imgf = field;
              $$renderer3.push(`<div class="svelte-xaj1ab"${attr_style("", { "text-align": imgf.align ?? "left" })}>`);
              push_element($$renderer3, "div", 2121, 8);
              if (imgf.src) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<img${attr("src", imgf.src)}${attr("alt", imgf.label)} loading="lazy" class="svelte-xaj1ab"${attr_style("", {
                  width: imgf.imgWidth ?? "100%",
                  height: imgf.imgHeight ?? "auto",
                  "object-fit": imgf.objectFit ?? "contain",
                  "max-width": "100%"
                })}/>`);
                push_element($$renderer3, "img", 2123, 12);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<div class="placeholder-box svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2127, 12);
                $$renderer3.push(`🖼 ${escape_html(imgf.label)}</div>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "video") {
              $$renderer3.push("<!--[3-->");
              const vf = field;
              const embed = vf.videoUrl ? getVideoEmbed(vf.videoUrl) : null;
              if (embed) {
                $$renderer3.push("<!--[0-->");
                const ratio = (vf.aspectRatio ?? "16:9").replace(":", "/");
                if (embed.type === "direct") {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<video${attr("src", embed.src)}${attr("controls", vf.showControls !== false, true)}${attr("autoplay", vf.autoplay ?? false, true)}${attr("muted", vf.muted ?? false, true)} class="svelte-xaj1ab"${attr_style("", { width: "100%", "aspect-ratio": ratio })}>`);
                  push_element($$renderer3, "video", 2137, 12);
                  $$renderer3.push(`</video>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<div class="video-wrap svelte-xaj1ab"${attr_style("", { "aspect-ratio": ratio })}>`);
                  push_element($$renderer3, "div", 2141, 12);
                  $$renderer3.push(`<iframe${attr("src", embed.src)}${attr("title", vf.label)} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen="" class="svelte-xaj1ab">`);
                  push_element($$renderer3, "iframe", 2142, 14);
                  $$renderer3.push(`</iframe>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]-->`);
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<div class="placeholder-box svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2148, 10);
                $$renderer3.push(`▶ ${escape_html(vf.label)}${escape_html(vf.videoUrl ? "" : "（URL未設定）")}</div>`);
                pop_element();
              }
              $$renderer3.push(`<!--]-->`);
            } else if (field.type === "form_link") {
              $$renderer3.push("<!--[4-->");
              const flf = field;
              $$renderer3.push(`<div class="form-link-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2153, 8);
              if (flf.targetFormId) {
                $$renderer3.push("<!--[0-->");
                if (flf.btnStyle === "link") {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<a${attr("href", `/form/${stringify(flf.targetFormId)}`)}${attr("target", flf.target ?? "_self")} class="form-link-anchor svelte-xaj1ab"${attr_style("", {
                    "font-size": flf.inputSize ? `${flf.inputSize}px` : void 0
                  })}>`);
                  push_element($$renderer3, "a", 2156, 14);
                  $$renderer3.push(`${escape_html(flf.linkText || flf.label)}</a>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<a${attr("href", `/form/${stringify(flf.targetFormId)}`)}${attr("target", flf.target ?? "_self")} class="form-link-btn svelte-xaj1ab"${attr_style("", {
                    "font-size": flf.inputSize ? `${flf.inputSize}px` : void 0
                  })}>`);
                  push_element($$renderer3, "a", 2161, 14);
                  $$renderer3.push(`${escape_html(flf.linkText || flf.label)}</a>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]-->`);
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2167, 12);
                $$renderer3.push(`（リンク先未設定）</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "form_button") {
              $$renderer3.push("<!--[5-->");
              const fb = field;
              $$renderer3.push(`<div class="btn-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2173, 8);
              if (fb.targetFormId) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<button type="button" class="action-btn svelte-xaj1ab"${attr_style(btnStyles(fb.btnVariant, fb.btnColor), { "font-size": fb.inputSize ? `${fb.inputSize}px` : void 0 })}>`);
                push_element($$renderer3, "button", 2175, 12);
                $$renderer3.push(`${escape_html(fb.btnText || fb.label)}</button>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2182, 12);
                $$renderer3.push(`🪟 ${escape_html(fb.label)}（フォーム未設定）</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "url_button") {
              $$renderer3.push("<!--[6-->");
              const ub = field;
              $$renderer3.push(`<div class="btn-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2188, 8);
              if (ub.href) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<a${attr("href", ub.href)}${attr("target", ub.target ?? "_blank")} class="action-btn svelte-xaj1ab"${attr_style(btnStyles(ub.btnVariant, ub.btnColor), { "font-size": ub.inputSize ? `${ub.inputSize}px` : void 0 })}>`);
                push_element($$renderer3, "a", 2190, 12);
                $$renderer3.push(`${escape_html(ub.btnText || ub.label)}</a>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2197, 12);
                $$renderer3.push(`🔗 ${escape_html(ub.label)}（URL未設定）</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "mail_button") {
              $$renderer3.push("<!--[7-->");
              const mb = field;
              const href = mb.mailto ? `mailto:${mb.mailto}` + (mb.subject ? `?subject=${encodeURIComponent(mb.subject)}` : "") + (mb.body ? `${mb.subject ? "&" : "?"}body=${encodeURIComponent(mb.body)}` : "") : "";
              $$renderer3.push(`<div class="btn-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2208, 8);
              if (mb.mailto) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<a${attr("href", href)} class="action-btn svelte-xaj1ab"${attr_style(btnStyles(mb.btnVariant, mb.btnColor), { "font-size": mb.inputSize ? `${mb.inputSize}px` : void 0 })}>`);
                push_element($$renderer3, "a", 2210, 12);
                $$renderer3.push(`✉ ${escape_html(mb.btnText || mb.label)}</a>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2217, 12);
                $$renderer3.push(`✉ ${escape_html(mb.label)}（メールアドレス未設定）</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (field.type === "help_button") {
              $$renderer3.push("<!--[8-->");
              const hb = field;
              $$renderer3.push(`<div class="btn-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2223, 8);
              $$renderer3.push(`<button type="button" class="help-btn svelte-xaj1ab"${attr_style(btnStyles(hb.btnVariant ?? "outline", hb.btnColor ?? "#4f46e5"), { "font-size": hb.inputSize ? `${hb.inputSize}px` : void 0 })}>`);
              push_element($$renderer3, "button", 2224, 10);
              $$renderer3.push(`${escape_html(hb.btnText || "?")}</button>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
            } else if (field.type === "url" && field.displayMode === "link") {
              $$renderer3.push("<!--[9-->");
              const uf = field;
              $$renderer3.push(`<a${attr("href", uf.href || "#")}${attr("target", uf.target ?? "_blank")} class="url-link-display svelte-xaj1ab"${attr_style("", { "font-size": uf.inputSize ? `${uf.inputSize}px` : void 0 })}>`);
              push_element($$renderer3, "a", 2240, 8);
              $$renderer3.push(`${escape_html(uf.linkText || uf.href || uf.label)}</a>`);
              pop_element();
            } else if (field.type === "tab") {
              $$renderer3.push("<!--[10-->");
              const tf = field;
              const curTab = activeTabIdx[field.name] ?? (tf.defaultTab ?? 0);
              $$renderer3.push(`<div class="tab-container svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2248, 8);
              $$renderer3.push(`<div class="tab-bar svelte-xaj1ab" role="tablist">`);
              push_element($$renderer3, "div", 2249, 10);
              $$renderer3.push(`<!--[-->`);
              const each_array_3 = ensure_array_like(tf.tabs ?? []);
              for (let ti = 0, $$length2 = each_array_3.length; ti < $$length2; ti++) {
                let tab = each_array_3[ti];
                $$renderer3.push(`<button type="button"${attr_class("tab-btn svelte-xaj1ab", void 0, { "tab-active": curTab === ti })} role="tab"${attr("aria-selected", curTab === ti)}>`);
                push_element($$renderer3, "button", 2251, 14);
                if (tab.icon) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="tab-icon svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2254, 30);
                  $$renderer3.push(`${escape_html(tab.icon)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> ${escape_html(tab.label)}</button>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--> `);
              if (!tf.tabs?.length) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2259, 14);
                $$renderer3.push(`（タブ未設定）</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
              $$renderer3.push(` <!--[-->`);
              const each_array_4 = ensure_array_like(tf.tabs ?? []);
              for (let ti = 0, $$length2 = each_array_4.length; ti < $$length2; ti++) {
                let tab = each_array_4[ti];
                if (curTab === ti) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<div class="tab-panel svelte-xaj1ab" role="tabpanel">`);
                  push_element($$renderer3, "div", 2264, 14);
                  if (tab.formId) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="tab-form-embed svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 2266, 18);
                    $$renderer3.push(`<iframe${attr("src", `/form/${stringify(tab.formId)}`)}${attr("title", tab.label)} style="width:100%;border:none;min-height:400px;" loading="lazy" class="svelte-xaj1ab">`);
                    push_element($$renderer3, "iframe", 2267, 20);
                    $$renderer3.push(`</iframe>`);
                    pop_element();
                    $$renderer3.push(`</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    $$renderer3.push(`<p class="placeholder-text svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 2271, 18);
                    $$renderer3.push(`（フォームID未設定）</p>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (isAccordionField(field)) {
              $$renderer3.push("<!--[11-->");
              const af = field;
              $$renderer3.push(`<details class="accordion svelte-xaj1ab"${attr("open", af.defaultOpen, true)}>`);
              push_element($$renderer3, "details", 2281, 8);
              $$renderer3.push(`<summary class="accordion-head svelte-xaj1ab">`);
              push_element($$renderer3, "summary", 2282, 10);
              if (af.icon) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="accordion-icon svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2283, 25);
                $$renderer3.push(`${escape_html(af.icon)}</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> <span class="svelte-xaj1ab">`);
              push_element($$renderer3, "span", 2284, 12);
              $$renderer3.push(`${escape_html(field.label)}</span>`);
              pop_element();
              $$renderer3.push(` <span class="accordion-caret svelte-xaj1ab">`);
              push_element($$renderer3, "span", 2285, 12);
              $$renderer3.push(`▾</span>`);
              pop_element();
              $$renderer3.push(`</summary>`);
              pop_element();
              $$renderer3.push(` <div class="accordion-body svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2287, 10);
              $$renderer3.push(`${html(af.bodyHtml ?? "")}</div>`);
              pop_element();
              $$renderer3.push(`</details>`);
              pop_element();
            } else if (isCardGroupField(field)) {
              $$renderer3.push("<!--[12-->");
              const cg = field;
              $$renderer3.push(`<div class="card-group-box svelte-xaj1ab"${attr_style("", { background: cg.cardColor || void 0 })}>`);
              push_element($$renderer3, "div", 2293, 8);
              $$renderer3.push(`<div class="card-group-head svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2294, 10);
              if (cg.icon) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="card-group-icon svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2295, 25);
                $$renderer3.push(`${escape_html(cg.icon)}</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> <span class="card-group-title svelte-xaj1ab">`);
              push_element($$renderer3, "span", 2296, 12);
              $$renderer3.push(`${escape_html(field.label)}</span>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
              $$renderer3.push(` `);
              if (cg.subtitle) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="card-group-sub svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2298, 27);
                $$renderer3.push(`${escape_html(cg.subtitle)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (isQrDisplayField(field)) {
              $$renderer3.push("<!--[13-->");
              const qf = field;
              const qrVal = (qf.qrValue ?? "").replace(/\{(\w+)\}/g, (_m, k) => getValue(k)) || pageUrl;
              $$renderer3.push(`<div class="qr-display svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2305, 8);
              if (qrVal) {
                $$renderer3.push("<!--[0-->");
                BarcodeDisplay($$renderer3, { value: qrVal, type: "qr", size: qf.qrSize ?? 160 });
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (field.label) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="qr-display-label svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2309, 27);
                $$renderer3.push(`${escape_html(field.label)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else if (isHtmlBlockField(field)) {
              $$renderer3.push("<!--[14-->");
              $$renderer3.push(`<div class="html-block svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2314, 8);
              $$renderer3.push(`${html(field.html ?? "")}</div>`);
              pop_element();
            } else if (isStaticTableField(field)) {
              $$renderer3.push("<!--[15-->");
              const stf = field;
              $$renderer3.push(`<div class="static-table-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2319, 8);
              if (field.label) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="static-table-label svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2320, 27);
                $$renderer3.push(`${escape_html(field.label)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> <table${attr_class("static-table svelte-xaj1ab", void 0, { "bordered": stf.bordered !== false, "striped": stf.striped })}>`);
              push_element($$renderer3, "table", 2321, 10);
              if (stf.headers?.length) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<thead class="svelte-xaj1ab">`);
                push_element($$renderer3, "thead", 2323, 14);
                $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                push_element($$renderer3, "tr", 2323, 21);
                $$renderer3.push(`<!--[-->`);
                const each_array_5 = ensure_array_like(stf.headers);
                for (let $$index_4 = 0, $$length2 = each_array_5.length; $$index_4 < $$length2; $$index_4++) {
                  let h = each_array_5[$$index_4];
                  $$renderer3.push(`<th class="svelte-xaj1ab">`);
                  push_element($$renderer3, "th", 2323, 49);
                  $$renderer3.push(`${escape_html(h)}</th>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></tr>`);
                pop_element();
                $$renderer3.push(`</thead>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--><tbody class="svelte-xaj1ab">`);
              push_element($$renderer3, "tbody", 2325, 12);
              $$renderer3.push(`<!--[-->`);
              const each_array_6 = ensure_array_like(stf.rows ?? []);
              for (let $$index_6 = 0, $$length2 = each_array_6.length; $$index_6 < $$length2; $$index_6++) {
                let row = each_array_6[$$index_6];
                $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                push_element($$renderer3, "tr", 2327, 16);
                $$renderer3.push(`<!--[-->`);
                const each_array_7 = ensure_array_like(row);
                for (let $$index_5 = 0, $$length3 = each_array_7.length; $$index_5 < $$length3; $$index_5++) {
                  let cell = each_array_7[$$index_5];
                  $$renderer3.push(`<td class="svelte-xaj1ab">`);
                  push_element($$renderer3, "td", 2327, 39);
                  $$renderer3.push(`${escape_html(cell)}</td>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></tr>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></tbody>`);
              pop_element();
              $$renderer3.push(`</table>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
            } else if (isPdfViewField(field)) {
              $$renderer3.push("<!--[16-->");
              const pvf = field;
              $$renderer3.push(`<div class="pdf-view svelte-xaj1ab">`);
              push_element($$renderer3, "div", 2336, 8);
              if (field.label) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="pdf-view-label svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2337, 27);
                $$renderer3.push(`${escape_html(field.label)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (pvf.pdfUrl) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<iframe${attr("src", pvf.pdfUrl)}${attr("title", field.label || "PDF")} class="pdf-frame svelte-xaj1ab" loading="lazy"${attr_style("", { height: `${pvf.height ?? 500}px` })}>`);
                push_element($$renderer3, "iframe", 2339, 12);
                $$renderer3.push(`</iframe>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
                $$renderer3.push(`<p class="placeholder-text svelte-xaj1ab">`);
                push_element($$renderer3, "p", 2342, 12);
                $$renderer3.push(`（PDF URL未設定）</p>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
              $$renderer3.push(`<span class="field-label-wrap svelte-xaj1ab">`);
              push_element($$renderer3, "span", 2348, 8);
              $$renderer3.push(`<label class="field-label svelte-xaj1ab"${attr("for", `f-${field.name}`)}${attr_style("", {
                "font-size": field.labelSize ? `${field.labelSize}px` : void 0
              })}>`);
              push_element($$renderer3, "label", 2349, 10);
              $$renderer3.push(`${escape_html(field.label)} `);
              if (isRequired(field)) {
                $$renderer3.push("<!--[0-->");
                const rms = definition.requiredMarkStyle ?? "asterisk";
                if (rms === "asterisk") {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="req svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2354, 38);
                  $$renderer3.push(`*</span>`);
                  pop_element();
                } else if (rms === "text") {
                  $$renderer3.push("<!--[1-->");
                  $$renderer3.push(`<span class="req req-text svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2355, 39);
                  $$renderer3.push(`必須</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (field.displayFormat?.type && field.displayFormat.type !== "none") {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="fmt-badge svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2359, 14);
                $$renderer3.push(`${escape_html(field.displayFormat.type)}</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></label>`);
              pop_element();
              $$renderer3.push(` `);
              if (field.tooltip) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<span class="tooltip-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2363, 12);
                $$renderer3.push(`<button type="button" class="tooltip-btn svelte-xaj1ab" aria-label="説明を表示">`);
                push_element($$renderer3, "button", 2364, 14);
                $$renderer3.push(`?</button>`);
                pop_element();
                $$renderer3.push(` `);
                if (tooltipOpen === field.name) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="tooltip-popup svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2370, 16);
                  $$renderer3.push(`${escape_html(field.tooltip)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (definition.enableTTS && field.label) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<button type="button" class="tts-btn svelte-xaj1ab" title="音声で読み上げる" aria-label="音声読み上げ">`);
                push_element($$renderer3, "button", 2377, 12);
                $$renderer3.push(`🔊</button>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></span>`);
              pop_element();
              $$renderer3.push(` `);
              if (field.type === "url") {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="url"${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("placeholder", field.placeholder ?? "https://")} class="input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!(errors[field.name] || localErrors[field.name]))}${attr("aria-describedby", errors[field.name] || localErrors[field.name] ? `${field.name}-error` : void 0)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2383, 10);
                pop_element();
              } else if (field.type === "text") {
                $$renderer3.push("<!--[1-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)}${attr("type", field.passwordStrength ? "password" : "text")}${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("placeholder", field.placeholder ?? "")} class="input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!(errors[field.name] || localErrors[field.name] || realtimeErrors[field.name]))}${attr("aria-describedby", `${field.name}-error`)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2394, 10);
                pop_element();
                $$renderer3.push(` `);
                if (field.passwordStrength && getValue(field.name)) {
                  $$renderer3.push("<!--[0-->");
                  const ps = passwordStrengthScore(getValue(field.name));
                  $$renderer3.push(`<div class="pw-strength svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 2420, 12);
                  $$renderer3.push(`<div class="pw-meter svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 2421, 14);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_8 = ensure_array_like([0, 1, 2, 3]);
                  for (let $$index_7 = 0, $$length2 = each_array_8.length; $$index_7 < $$length2; $$index_7++) {
                    let i = each_array_8[$$index_7];
                    $$renderer3.push(`<span${attr_class("pw-seg svelte-xaj1ab", void 0, { "on": i < ps })}${attr("data-lvl", ps)}>`);
                    push_element($$renderer3, "span", 2423, 18);
                    $$renderer3.push(`</span>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                  $$renderer3.push(` <span class="pw-label svelte-xaj1ab"${attr("data-lvl", ps)}>`);
                  push_element($$renderer3, "span", 2426, 14);
                  $$renderer3.push(`${escape_html(PASSWORD_STRENGTH_LABELS[ps])}</span>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> `);
                if (field.validation?.maxLength) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="char-count svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2430, 12);
                  $$renderer3.push(`${escape_html(getValue(field.name).length)} / ${escape_html(field.validation.maxLength)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> `);
                if (field.barcodeType) {
                  $$renderer3.push("<!--[0-->");
                  const barcodeVal = getValue(field.barcodeSource ?? field.name);
                  if (barcodeVal) {
                    $$renderer3.push("<!--[0-->");
                    BarcodeDisplay($$renderer3, { value: barcodeVal, type: field.barcodeType });
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]-->`);
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "textarea") {
                $$renderer3.push("<!--[2-->");
                $$renderer3.push(`<textarea${attr("id", `f-${field.name}`)}${attr("name", field.name)}${attr("placeholder", field.placeholder ?? "")} class="input textarea svelte-xaj1ab"${attr("rows", 4)}${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!(errors[field.name] || localErrors[field.name] || realtimeErrors[field.name]))}${attr("aria-describedby", `${field.name}-error`)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0,
                  "min-height": field.inputHeight ? `${field.inputHeight}px` : void 0
                })}>`);
                push_element($$renderer3, "textarea", 2440, 10);
                const $$body = escape_html(getValue(field.name));
                if ($$body) {
                  $$renderer3.push(`${$$body}`);
                }
                $$renderer3.push(`</textarea>`);
                pop_element();
                $$renderer3.push(` `);
                if (field.validation?.maxLength) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="char-count svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2456, 12);
                  $$renderer3.push(`${escape_html(getValue(field.name).length)} / ${escape_html(field.validation.maxLength)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "number") {
                $$renderer3.push("<!--[3-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="number"${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("placeholder", field.placeholder ?? "")} class="input input-sm svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!(errors[field.name] || realtimeErrors[field.name]))}${attr("aria-describedby", `${field.name}-error`)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2460, 10);
                pop_element();
              } else if (field.type === "date") {
                $$renderer3.push("<!--[4-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="date"${attr("name", field.name)}${attr("value", getValue(field.name))} class="input input-sm svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!(errors[field.name] || realtimeErrors[field.name]))}${attr("aria-describedby", `${field.name}-error`)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2473, 10);
                pop_element();
              } else if (field.type === "select" && isChoiceField(field)) {
                $$renderer3.push("<!--[5-->");
                const opts = getEffectiveOptions(field);
                $$renderer3.push(`<select${attr("id", `f-${field.name}`)}${attr("name", field.name)} class="input select svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr("aria-required", isRequired(field))}${attr("aria-invalid", !!errors[field.name])}${attr("aria-describedby", errors[field.name] ? `${field.name}-error` : void 0)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}>`);
                push_element($$renderer3, "select", 2487, 10);
                $$renderer3.option(
                  { value: "", class: "" },
                  ($$renderer4) => {
                    push_element($$renderer4, "option", 2494, 12);
                    $$renderer4.push(`-- 選択してください --`);
                    pop_element();
                  },
                  "svelte-xaj1ab"
                );
                $$renderer3.push(`<!--[-->`);
                const each_array_9 = ensure_array_like(opts);
                for (let $$index_8 = 0, $$length2 = each_array_9.length; $$index_8 < $$length2; $$index_8++) {
                  let o = each_array_9[$$index_8];
                  $$renderer3.option(
                    {
                      value: o.value,
                      selected: getValue(field.name) === o.value,
                      class: ""
                    },
                    ($$renderer4) => {
                      push_element($$renderer4, "option", 2496, 14);
                      $$renderer4.push(`${escape_html(o.label)}`);
                      pop_element();
                    },
                    "svelte-xaj1ab"
                  );
                }
                $$renderer3.push(`<!--]--></select>`);
                pop_element();
              } else if (field.type === "radio" && isChoiceField(field)) {
                $$renderer3.push("<!--[6-->");
                const opts = getEffectiveOptions(field);
                $$renderer3.push(`<div class="radio-group svelte-xaj1ab" role="radiogroup">`);
                push_element($$renderer3, "div", 2502, 10);
                $$renderer3.push(`<!--[-->`);
                const each_array_10 = ensure_array_like(opts);
                for (let $$index_9 = 0, $$length2 = each_array_10.length; $$index_9 < $$length2; $$index_9++) {
                  let o = each_array_10[$$index_9];
                  $$renderer3.push(`<label class="radio-label svelte-xaj1ab"${attr_style("", {
                    "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                  })}>`);
                  push_element($$renderer3, "label", 2504, 14);
                  $$renderer3.push(`<input type="radio"${attr("name", field.name)}${attr("value", o.value)}${attr("checked", getValue(field.name) === o.value, true)}${attr("disabled", !isFieldEditable(field), true)} class="svelte-xaj1ab"/>`);
                  push_element($$renderer3, "input", 2505, 16);
                  pop_element();
                  $$renderer3.push(` ${escape_html(o.label)}</label>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (field.type === "checkbox" && isChoiceField(field)) {
                $$renderer3.push("<!--[7-->");
                const cf = field;
                const opts = getEffectiveOptions(cf);
                if (cf.displayAs === "toggle" && opts.length === 1) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<label class="toggle-wrap svelte-xaj1ab"${attr_style("", {
                    "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                  })}>`);
                  push_element($$renderer3, "label", 2517, 12);
                  $$renderer3.push(`<input type="checkbox" class="toggle-input svelte-xaj1ab"${attr("name", field.name)}${attr("value", opts[0].value)}${attr("checked", getChecked(field.name, opts[0].value), true)}${attr("disabled", !isFieldEditable(field), true)}/>`);
                  push_element($$renderer3, "input", 2518, 14);
                  pop_element();
                  $$renderer3.push(` <span class="toggle-slider svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2521, 14);
                  $$renderer3.push(`</span>`);
                  pop_element();
                  $$renderer3.push(` <span class="toggle-text svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2522, 14);
                  $$renderer3.push(`${escape_html(opts[0].label)}</span>`);
                  pop_element();
                  $$renderer3.push(`</label>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<div class="checkbox-group svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 2525, 12);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_11 = ensure_array_like(opts);
                  for (let $$index_10 = 0, $$length2 = each_array_11.length; $$index_10 < $$length2; $$index_10++) {
                    let o = each_array_11[$$index_10];
                    $$renderer3.push(`<label class="checkbox-label svelte-xaj1ab"${attr_style("", {
                      "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                    })}>`);
                    push_element($$renderer3, "label", 2527, 16);
                    $$renderer3.push(`<input type="checkbox"${attr("name", field.name)}${attr("value", o.value)}${attr("checked", getChecked(field.name, o.value), true)}${attr("disabled", !isFieldEditable(field), true)} class="svelte-xaj1ab"/>`);
                    push_element($$renderer3, "input", 2528, 18);
                    pop_element();
                    $$renderer3.push(` ${escape_html(o.label)}</label>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "listbox") {
                $$renderer3.push("<!--[8-->");
                const lbf = field;
                $$renderer3.push(`<select${attr("id", `f-${field.name}`)}${attr("name", field.name)}${attr("size", lbf.listSize ?? 5)}${attr("multiple", lbf.multiple ?? false, true)} class="input listbox svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}>`);
                push_element($$renderer3, "select", 2538, 10);
                if (!lbf.multiple) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.option(
                    { value: "", class: "" },
                    ($$renderer4) => {
                      push_element($$renderer4, "option", 2551, 31);
                      $$renderer4.push(`-- 選択してください --`);
                      pop_element();
                    },
                    "svelte-xaj1ab"
                  );
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--><!--[-->`);
                const each_array_12 = ensure_array_like(lbf.options);
                for (let $$index_11 = 0, $$length2 = each_array_12.length; $$index_11 < $$length2; $$index_11++) {
                  let opt = each_array_12[$$index_11];
                  $$renderer3.option(
                    {
                      value: opt,
                      selected: lbf.multiple ? getChecked(field.name, opt) : getValue(field.name) === opt,
                      class: ""
                    },
                    ($$renderer4) => {
                      push_element($$renderer4, "option", 2553, 14);
                      $$renderer4.push(`${escape_html(opt)}`);
                      pop_element();
                    },
                    "svelte-xaj1ab"
                  );
                }
                $$renderer3.push(`<!--]--></select>`);
                pop_element();
              } else if (field.type === "tree") {
                $$renderer3.push("<!--[9-->");
                const tf = field;
                $$renderer3.push(`<div class="tree-wrap svelte-xaj1ab"${attr("id", `f-${field.name}`)}>`);
                push_element($$renderer3, "div", 2562, 10);
                if (tf.treeItems?.length) {
                  $$renderer3.push("<!--[0-->");
                  treeNodes($$renderer3, tf.treeItems, tf.name, tf.multiple ?? false, tf.expandAll ?? false, 0);
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<p class="placeholder-text svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 2566, 14);
                  $$renderer3.push(`（ツリーデータ未設定）</p>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (field.type === "datagrid") {
                $$renderer3.push("<!--[10-->");
                const dgf = field;
                const cols = dgf.columns ?? [];
                const fromForm = !!dgf.formSource?.formId;
                const useStatus = fromForm && !!dgf.formSource?.enableStatus;
                const matchedRows = useStatus ? getFilteredSortedRows(dgf).filter((r) => statusFilterOf(dgf) === "all" ? true : statusFilterOf(dgf) === "done" ? rowDone(dgf, r) : !rowDone(dgf, r)) : getFilteredSortedRows(dgf);
                const visibleRows = fromForm ? pagedGridRows(dgf, matchedRows) : matchedRows;
                const allRows = getGridRows(dgf.name);
                const showAct = !viewonly() && !fromForm;
                $$renderer3.push(`<div class="datagrid-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2584, 10);
                if (cols.length === 0) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<p class="placeholder-text svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 2586, 14);
                  $$renderer3.push(`（列定義未設定）</p>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  if (useStatus) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="dg-status-bar svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 2590, 16);
                    $$renderer3.push(`<label class="dg-status-filter svelte-xaj1ab">`);
                    push_element($$renderer3, "label", 2591, 18);
                    $$renderer3.push(`<span class="svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 2592, 20);
                    $$renderer3.push(`処理状況</span>`);
                    pop_element();
                    $$renderer3.push(` `);
                    $$renderer3.select(
                      {
                        value: statusFilterOf(dgf),
                        onchange: (e) => setStatusFilter(dgf, e.target.value),
                        class: ""
                      },
                      ($$renderer4) => {
                        $$renderer4.push(`<!--[-->`);
                        const each_array_13 = ensure_array_like(Object.entries(GRID_STATUS_FILTER_LABELS));
                        for (let $$index_12 = 0, $$length2 = each_array_13.length; $$index_12 < $$length2; $$index_12++) {
                          let [v, label] = each_array_13[$$index_12];
                          $$renderer4.option(
                            { value: v, class: "" },
                            ($$renderer5) => {
                              push_element($$renderer5, "option", 2596, 24);
                              $$renderer5.push(`${escape_html(label)}`);
                              pop_element();
                            },
                            "svelte-xaj1ab"
                          );
                        }
                        $$renderer4.push(`<!--]-->`);
                      },
                      "svelte-xaj1ab"
                    );
                    $$renderer3.push(`</label>`);
                    pop_element();
                    $$renderer3.push(`</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> `);
                  if (dgf.enableFilter) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<input type="text" class="dg-filter svelte-xaj1ab" placeholder="🔍 フィルタ..."${attr("value", dgFilter[dgf.name] ?? "")}/>`);
                    push_element($$renderer3, "input", 2604, 16);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> <div${attr_class("datagrid-scroll svelte-xaj1ab", void 0, { "dg-busy": dgLoading[dgf.name] })}>`);
                  push_element($$renderer3, "div", 2610, 14);
                  if (dgLoading[dgf.name]) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="dg-loading svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 2612, 18);
                    $$renderer3.push(`読み込み中…</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> <table class="datagrid svelte-xaj1ab">`);
                  push_element($$renderer3, "table", 2614, 16);
                  $$renderer3.push(`<thead class="svelte-xaj1ab">`);
                  push_element($$renderer3, "thead", 2615, 18);
                  $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                  push_element($$renderer3, "tr", 2616, 20);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_14 = ensure_array_like(cols);
                  for (let $$index_13 = 0, $$length2 = each_array_14.length; $$index_13 < $$length2; $$index_13++) {
                    let col = each_array_14[$$index_13];
                    $$renderer3.push(`<th class="svelte-xaj1ab"${attr_style("", { width: col.width ? `${col.width}px` : void 0 })}>`);
                    push_element($$renderer3, "th", 2618, 24);
                    if (dgf.enableSort && col.sortable !== false) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<button type="button" class="dg-sort-btn svelte-xaj1ab">`);
                      push_element($$renderer3, "button", 2620, 28);
                      $$renderer3.push(`${escape_html(col.label)} `);
                      if (dgSort[dgf.name]?.col === col.name) {
                        $$renderer3.push("<!--[0-->");
                        $$renderer3.push(`${escape_html(dgSort[dgf.name]?.dir === "asc" ? " ▲" : " ▼")}`);
                      } else {
                        $$renderer3.push("<!--[-1-->");
                        $$renderer3.push(`<span class="dg-sort-idle svelte-xaj1ab">`);
                        push_element($$renderer3, "span", 2626, 32);
                        $$renderer3.push(`⇅</span>`);
                        pop_element();
                      }
                      $$renderer3.push(`<!--]--></button>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                      $$renderer3.push(`${escape_html(col.label)}`);
                    }
                    $$renderer3.push(`<!--]--></th>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]-->`);
                  if (showAct) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<th class="dg-act svelte-xaj1ab">`);
                    push_element($$renderer3, "th", 2634, 35);
                    $$renderer3.push(`</th>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></tr>`);
                  pop_element();
                  $$renderer3.push(`</thead>`);
                  pop_element();
                  $$renderer3.push(`<tbody class="svelte-xaj1ab">`);
                  push_element($$renderer3, "tbody", 2637, 18);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_15 = ensure_array_like(visibleRows);
                  for (let ri = 0, $$length2 = each_array_15.length; ri < $$length2; ri++) {
                    let row = each_array_15[ri];
                    const actualIdx = allRows.findIndex((r) => r === row);
                    $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                    push_element($$renderer3, "tr", 2641, 22);
                    $$renderer3.push(`<!--[-->`);
                    const each_array_16 = ensure_array_like(cols);
                    for (let $$index_15 = 0, $$length3 = each_array_16.length; $$index_15 < $$length3; $$index_15++) {
                      let col = each_array_16[$$index_15];
                      $$renderer3.push(`<td class="svelte-xaj1ab">`);
                      push_element($$renderer3, "td", 2643, 26);
                      if (useStatus && col.name === GRID_STATUS_DONE) {
                        $$renderer3.push("<!--[0-->");
                        $$renderer3.push(`<label${attr_class("dg-done-cell svelte-xaj1ab", void 0, { "dirty": isRowDirty(dgf, row) })}>`);
                        push_element($$renderer3, "label", 2645, 30);
                        $$renderer3.push(`<input type="checkbox"${attr("checked", rowDone(dgf, row), true)}${attr("disabled", !canEditStatus(), true)} class="svelte-xaj1ab"/>`);
                        push_element($$renderer3, "input", 2646, 32);
                        pop_element();
                        $$renderer3.push(` `);
                        if (isRowDirty(dgf, row)) {
                          $$renderer3.push("<!--[0-->");
                          $$renderer3.push(`<span class="dg-dirty-mark svelte-xaj1ab">`);
                          push_element($$renderer3, "span", 2649, 58);
                          $$renderer3.push(`未保存</span>`);
                          pop_element();
                        } else {
                          $$renderer3.push("<!--[-1-->");
                        }
                        $$renderer3.push(`<!--]--></label>`);
                        pop_element();
                      } else if (fromForm) {
                        $$renderer3.push("<!--[1-->");
                        $$renderer3.push(`<span class="dg-ro-cell svelte-xaj1ab">`);
                        push_element($$renderer3, "span", 2652, 30);
                        $$renderer3.push(`${escape_html(String(row[col.name] ?? ""))}</span>`);
                        pop_element();
                      } else if (col.type === "select") {
                        $$renderer3.push("<!--[2-->");
                        $$renderer3.select(
                          {
                            class: "dg-cell",
                            disabled: !isFieldEditable(field),
                            value: String(row[col.name] ?? ""),
                            onchange: (e) => updateGridCell(dgf, actualIdx, col.name, e.target.value)
                          },
                          ($$renderer4) => {
                            $$renderer4.option(
                              { value: "", class: "" },
                              ($$renderer5) => {
                                push_element($$renderer5, "option", 2657, 32);
                                pop_element();
                              },
                              "svelte-xaj1ab"
                            );
                            $$renderer4.push(`<!--[-->`);
                            const each_array_17 = ensure_array_like(col.options ?? []);
                            for (let $$index_14 = 0, $$length4 = each_array_17.length; $$index_14 < $$length4; $$index_14++) {
                              let opt = each_array_17[$$index_14];
                              $$renderer4.option(
                                {
                                  value: opt,
                                  selected: String(row[col.name] ?? "") === opt,
                                  class: ""
                                },
                                ($$renderer5) => {
                                  push_element($$renderer5, "option", 2659, 34);
                                  $$renderer5.push(`${escape_html(opt)}`);
                                  pop_element();
                                },
                                "svelte-xaj1ab"
                              );
                            }
                            $$renderer4.push(`<!--]-->`);
                          },
                          "svelte-xaj1ab"
                        );
                      } else {
                        $$renderer3.push("<!--[-1-->");
                        $$renderer3.push(`<input class="dg-cell svelte-xaj1ab"${attr("type", col.type === "number" ? "number" : col.type === "date" ? "date" : "text")}${attr("value", String(row[col.name] ?? ""))}${attr("disabled", !isFieldEditable(field), true)}/>`);
                        push_element($$renderer3, "input", 2663, 30);
                        pop_element();
                      }
                      $$renderer3.push(`<!--]--></td>`);
                      pop_element();
                    }
                    $$renderer3.push(`<!--]-->`);
                    if (showAct) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<td class="dg-act svelte-xaj1ab">`);
                      push_element($$renderer3, "td", 2675, 26);
                      $$renderer3.push(`<button type="button" class="dg-del svelte-xaj1ab"${attr("disabled", allRows.length <= (dgf.minRows ?? 0), true)}>`);
                      push_element($$renderer3, "button", 2676, 28);
                      $$renderer3.push(`✕</button>`);
                      pop_element();
                      $$renderer3.push(`</td>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--></tr>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]-->`);
                  if (visibleRows.length === 0) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                    push_element($$renderer3, "tr", 2684, 22);
                    $$renderer3.push(`<td${attr("colspan", cols.length + (showAct ? 1 : 0))} class="dg-empty svelte-xaj1ab">`);
                    push_element($$renderer3, "td", 2684, 26);
                    $$renderer3.push(`${escape_html(dgFilter[dgf.name] ? "一致する行がありません" : "行がありません")}</td>`);
                    pop_element();
                    $$renderer3.push(`</tr>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></tbody>`);
                  pop_element();
                  $$renderer3.push(`</table>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (fromForm) {
                    $$renderer3.push("<!--[0-->");
                    const total = matchedRows.length;
                    const page = currentGridPage(dgf, total);
                    const pages2 = gridPageCount(dgf, total);
                    const size = gridPageSize(dgf);
                    $$renderer3.push(`<div class="dg-pager svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 2698, 16);
                    $$renderer3.push(`<button type="button" class="dg-page-btn svelte-xaj1ab"${attr("disabled", page <= 0, true)}>`);
                    push_element($$renderer3, "button", 2699, 18);
                    $$renderer3.push(`◀ 前件</button>`);
                    pop_element();
                    $$renderer3.push(` <span class="dg-page-info svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 2702, 18);
                    if (total === 0) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`0 件`);
                    } else {
                      $$renderer3.push("<!--[-1-->");
                      $$renderer3.push(`${escape_html(page * size + 1)}–${escape_html(Math.min((page + 1) * size, total))} / 全 ${escape_html(total)} 件 <small class="svelte-xaj1ab">`);
                      push_element($$renderer3, "small", 2707, 22);
                      $$renderer3.push(`（${escape_html(page + 1)}/${escape_html(pages2)} ページ）</small>`);
                      pop_element();
                    }
                    $$renderer3.push(`<!--]--></span>`);
                    pop_element();
                    $$renderer3.push(` <button type="button" class="dg-page-btn svelte-xaj1ab"${attr("disabled", page >= pages2 - 1, true)}>`);
                    push_element($$renderer3, "button", 2710, 18);
                    $$renderer3.push(`次件 ▶</button>`);
                    pop_element();
                    $$renderer3.push(`</div>`);
                    pop_element();
                    $$renderer3.push(` `);
                    if (dgError[dgf.name]) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<p class="dg-error svelte-xaj1ab">`);
                      push_element($$renderer3, "p", 2715, 18);
                      $$renderer3.push(`${escape_html(dgError[dgf.name])}</p>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--> `);
                    if (useStatus) {
                      $$renderer3.push("<!--[0-->");
                      const dirty = dirtyChanges(dgf);
                      $$renderer3.push(`<div class="dg-status-actions svelte-xaj1ab">`);
                      push_element($$renderer3, "div", 2719, 18);
                      if (canEditStatus()) {
                        $$renderer3.push("<!--[0-->");
                        $$renderer3.push(`<button type="button" class="dg-update-btn svelte-xaj1ab"${attr("disabled", dirty.length === 0 || dgStatusSaving[dgf.name], true)}>`);
                        push_element($$renderer3, "button", 2721, 22);
                        $$renderer3.push(`${escape_html(dgStatusSaving[dgf.name] ? "更新中…" : `更新${dirty.length ? `（${dirty.length}件）` : ""}`)}</button>`);
                        pop_element();
                      } else {
                        $$renderer3.push("<!--[-1-->");
                        $$renderer3.push(`<span class="dg-status-note svelte-xaj1ab">`);
                        push_element($$renderer3, "span", 2727, 22);
                        $$renderer3.push(`処理済チェックの更新にはログインが必要です</span>`);
                        pop_element();
                      }
                      $$renderer3.push(`<!--]--> `);
                      if (dgStatusMsg[dgf.name]) {
                        $$renderer3.push("<!--[0-->");
                        $$renderer3.push(`<span class="dg-status-msg svelte-xaj1ab">`);
                        push_element($$renderer3, "span", 2730, 22);
                        $$renderer3.push(`${escape_html(dgStatusMsg[dgf.name])}</span>`);
                        pop_element();
                      } else {
                        $$renderer3.push("<!--[-1-->");
                      }
                      $$renderer3.push(`<!--]--></div>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]-->`);
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    if (!viewonly() && (!dgf.maxRows || allRows.length < dgf.maxRows)) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<button type="button" class="dg-add svelte-xaj1ab">`);
                      push_element($$renderer3, "button", 2736, 18);
                      $$renderer3.push(`＋ ${escape_html(dgf.addRowLabel ?? "行を追加")}</button>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", dgf.name)}${attr("value", JSON.stringify(allRows))} class="svelte-xaj1ab"/>`);
                    push_element($$renderer3, "input", 2740, 16);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]-->`);
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (field.type === "time") {
                $$renderer3.push("<!--[11-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="time"${attr("name", field.name)}${attr("value", getValue(field.name))} class="input input-sm svelte-xaj1ab"${attr("min", field.validation?.min)}${attr("max", field.validation?.max)}${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2746, 10);
                pop_element();
              } else if (field.type === "email_input") {
                $$renderer3.push("<!--[12-->");
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="email"${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("placeholder", field.placeholder ?? "example@domain.com")} class="input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2753, 10);
                pop_element();
              } else if (field.type === "phone") {
                $$renderer3.push("<!--[13-->");
                const pf = field;
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="tel"${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("placeholder", field.placeholder ?? (pf.format === "jp" ? "000-0000-0000" : "電話番号"))}${attr("pattern", pf.format === "jp" ? "[0-9\\-]{10,13}" : void 0)} class="input input-sm svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2760, 10);
                pop_element();
              } else if (field.type === "slider") {
                $$renderer3.push("<!--[14-->");
                const sf = field;
                const sliderVal = Number(getValue(field.name)) || (sf.min ?? 0);
                $$renderer3.push(`<div class="slider-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2770, 10);
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="range"${attr("name", field.name)}${attr("value", sliderVal)}${attr("min", sf.min ?? 0)}${attr("max", sf.max ?? 100)}${attr("step", sf.step ?? 1)} class="slider-input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}/>`);
                push_element($$renderer3, "input", 2771, 12);
                pop_element();
                $$renderer3.push(` `);
                if (sf.showValue !== false) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="slider-value svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2778, 14);
                  $$renderer3.push(`${escape_html(sliderVal)}${escape_html(sf.unit ? ` ${sf.unit}` : "")}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <div class="slider-minmax svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2780, 12);
                $$renderer3.push(`<span class="svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2781, 14);
                $$renderer3.push(`${escape_html(sf.min ?? 0)}${escape_html(sf.unit ? ` ${sf.unit}` : "")}</span>`);
                pop_element();
                $$renderer3.push(` <span class="svelte-xaj1ab">`);
                push_element($$renderer3, "span", 2782, 14);
                $$renderer3.push(`${escape_html(sf.max ?? 100)}${escape_html(sf.unit ? ` ${sf.unit}` : "")}</span>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "spinner") {
                $$renderer3.push("<!--[15-->");
                const spf = field;
                const spVal = Number(getValue(field.name)) || (spf.default ?? spf.min ?? 0);
                $$renderer3.push(`<div class="spinner-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2789, 10);
                $$renderer3.push(`<button type="button" class="spinner-btn svelte-xaj1ab"${attr("disabled", !isFieldEditable(field) || spf.min !== void 0 && spVal <= spf.min, true)}>`);
                push_element($$renderer3, "button", 2790, 12);
                $$renderer3.push(`−</button>`);
                pop_element();
                $$renderer3.push(` <input${attr("id", `f-${field.name}`)} type="number"${attr("name", field.name)}${attr("value", spVal)}${attr("min", spf.min)}${attr("max", spf.max)}${attr("step", spf.step ?? 1)} class="spinner-input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2797, 12);
                pop_element();
                $$renderer3.push(` <button type="button" class="spinner-btn svelte-xaj1ab"${attr("disabled", !isFieldEditable(field) || spf.max !== void 0 && spVal >= spf.max, true)}>`);
                push_element($$renderer3, "button", 2804, 12);
                $$renderer3.push(`＋</button>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "map") {
                $$renderer3.push("<!--[16-->");
                await_block($$renderer3, import('./MapField-Bt4YSaes.js'), () => {
                }, ({ default: MapField }) => {
                  if (MapField) {
                    $$renderer3.push("<!--[-->");
                    MapField($$renderer3, {
                      field,
                      value: String(values[field.name] ?? ""),
                      onValueChange: (v) => {
                        values = { ...values, [field.name]: v };
                      },
                      preview: viewonly(),
                      fieldId: `map_${field.name}`
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                  $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", String(values[field.name] ?? ""))} class="svelte-xaj1ab"/>`);
                  push_element($$renderer3, "input", 2822, 12);
                  pop_element();
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "weather") {
                $$renderer3.push("<!--[17-->");
                await_block($$renderer3, import('./WeatherDisplay-CZeT__Ge.js'), () => {
                }, ({ default: WeatherDisplay }) => {
                  if (WeatherDisplay) {
                    $$renderer3.push("<!--[-->");
                    WeatherDisplay($$renderer3, { field, values, preview: viewonly() });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "chart") {
                $$renderer3.push("<!--[18-->");
                await_block($$renderer3, import('./ChartField-BwGP6Wlx.js'), () => {
                }, ({ default: ChartField }) => {
                  if (ChartField) {
                    $$renderer3.push("<!--[-->");
                    ChartField($$renderer3, { field, values });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "count") {
                $$renderer3.push("<!--[19-->");
                await_block($$renderer3, import('./CountField-jYD1CtKG.js'), () => {
                }, ({ default: CountField }) => {
                  if (CountField) {
                    $$renderer3.push("<!--[-->");
                    CountField($$renderer3, { field, values });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "reaction") {
                $$renderer3.push("<!--[20-->");
                await_block($$renderer3, import('./ReactionField-_KCBIXe4.js'), () => {
                }, ({ default: ReactionField }) => {
                  if (ReactionField) {
                    $$renderer3.push("<!--[-->");
                    ReactionField($$renderer3, { field, formId: formId ?? null, preview: viewonly() });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "evaluation") {
                $$renderer3.push("<!--[21-->");
                await_block($$renderer3, import('./EvaluationField-D0kU-hfB.js'), () => {
                }, ({ default: EvaluationField }) => {
                  if (EvaluationField) {
                    $$renderer3.push("<!--[-->");
                    EvaluationField($$renderer3, {
                      field,
                      get values() {
                        return values;
                      },
                      set values($$value) {
                        values = $$value;
                        $$settled = false;
                      }
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "voice") {
                $$renderer3.push("<!--[22-->");
                await_block($$renderer3, import('./VoiceControl-DdHdA8Nh.js'), () => {
                }, ({ default: VoiceControl }) => {
                  if (VoiceControl) {
                    $$renderer3.push("<!--[-->");
                    VoiceControl($$renderer3, {
                      field,
                      preview: viewonly(),
                      get values() {
                        return values;
                      },
                      set values($$value) {
                        values = $$value;
                        $$settled = false;
                      }
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                });
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "file_search") {
                $$renderer3.push("<!--[23-->");
                const fsf = field;
                const filtered = getFilteredItems(fsf);
                $$renderer3.push(`<div class="search-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2862, 10);
                $$renderer3.push(`<input type="text"${attr("id", `f-${field.name}`)}${attr("value", getSearchText(field.name))}${attr("placeholder", field.placeholder ?? "検索...")} class="input svelte-xaj1ab" autocomplete="off"${attr("disabled", !isFieldEditable(field), true)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2863, 12);
                pop_element();
                $$renderer3.push(` `);
                if (searchOpen[field.name] && filtered.length > 0) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<ul class="search-dropdown svelte-xaj1ab">`);
                  push_element($$renderer3, "ul", 2881, 14);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_18 = ensure_array_like(filtered);
                  for (let $$index_17 = 0, $$length2 = each_array_18.length; $$index_17 < $$length2; $$index_17++) {
                    let item = each_array_18[$$index_17];
                    $$renderer3.push(`<li class="svelte-xaj1ab">`);
                    push_element($$renderer3, "li", 2883, 18);
                    $$renderer3.push(`<button type="button" class="search-item svelte-xaj1ab">`);
                    push_element($$renderer3, "button", 2883, 22);
                    $$renderer3.push(`${escape_html(item.label)}</button>`);
                    pop_element();
                    $$renderer3.push(`</li>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></ul>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 2890, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "lookup") {
                $$renderer3.push("<!--[24-->");
                const lf = field;
                $$renderer3.push(`<div class="search-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 2895, 10);
                $$renderer3.push(`<input type="text"${attr("id", `f-${field.name}`)}${attr("value", lookupQuery[field.name] ?? getValue(field.name))}${attr("placeholder", lf.placeholder ?? "検索...")} class="input svelte-xaj1ab" autocomplete="off"${attr("disabled", !isFieldEditable(field), true)} role="combobox"${attr("aria-label", field.label)}${attr("aria-required", isRequired(field))}${attr("aria-expanded", lookupOpen[field.name] ?? false)} aria-haspopup="listbox" aria-autocomplete="list"${attr("aria-controls", `lookup-list-${field.name}`)}${attr("aria-invalid", !!(errors[field.name] || localErrors[field.name]))}${attr("aria-describedby", errors[field.name] || localErrors[field.name] ? `${field.name}-error` : void 0)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 2896, 12);
                pop_element();
                $$renderer3.push(` `);
                if (lookupOpen[field.name] && (lookupResults[field.name]?.length ?? 0) > 0) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<ul${attr("id", `lookup-list-${field.name}`)} role="listbox" class="search-dropdown svelte-xaj1ab">`);
                  push_element($$renderer3, "ul", 2918, 14);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_19 = ensure_array_like(lookupResults[field.name]);
                  for (let $$index_18 = 0, $$length2 = each_array_19.length; $$index_18 < $$length2; $$index_18++) {
                    let item = each_array_19[$$index_18];
                    $$renderer3.push(`<li role="option"${attr("aria-selected", getValue(field.name) === item.value)} class="svelte-xaj1ab">`);
                    push_element($$renderer3, "li", 2920, 18);
                    $$renderer3.push(`<button type="button" class="search-item svelte-xaj1ab">`);
                    push_element($$renderer3, "button", 2922, 20);
                    $$renderer3.push(`${escape_html(item.label)}</button>`);
                    pop_element();
                    $$renderer3.push(`</li>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></ul>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 2930, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "file") {
                $$renderer3.push("<!--[25-->");
                const ff = field;
                if (ff.dropzone) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<div${attr_class("dropzone svelte-xaj1ab", void 0, { "dropzone-over": dragOver[field.name] })}>`);
                  push_element($$renderer3, "div", 2962, 12);
                  $$renderer3.push(`<span class="dropzone-text svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 2976, 14);
                  $$renderer3.push(`ここにファイルをドロップ、または</span>`);
                  pop_element();
                  $$renderer3.push(` <label class="dropzone-label svelte-xaj1ab">`);
                  push_element($$renderer3, "label", 2977, 14);
                  $$renderer3.push(`<input type="file"${attr("accept", ff.accept)}${attr("multiple", ff.multiple ?? false, true)} class="hidden-file svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}/>`);
                  push_element($$renderer3, "input", 2978, 16);
                  pop_element();
                  $$renderer3.push(` クリックして選択</label>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (getValue(field.name)) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<p class="file-name svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 2990, 16);
                    $$renderer3.push(`${escape_html(getValue(field.name))}</p>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="file"${attr("accept", ff.accept)}${attr("multiple", ff.multiple ?? false, true)} class="input svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}/>`);
                  push_element($$renderer3, "input", 2994, 12);
                  pop_element();
                  $$renderer3.push(` `);
                  if (getValue(field.name)) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<p class="file-name svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 3004, 14);
                    $$renderer3.push(`${escape_html(getValue(field.name))}</p>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]-->`);
                }
                $$renderer3.push(`<!--]-->`);
              } else if (field.type === "image_upload") {
                $$renderer3.push("<!--[26-->");
                $$renderer3.push(`<div class="image-upload-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3010, 10);
                if (imagePreviews[field.name]) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<img${attr("src", imagePreviews[field.name])} alt="プレビュー" class="image-preview svelte-xaj1ab"/>`);
                  push_element($$renderer3, "img", 3012, 14);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <label class="dropzone-label svelte-xaj1ab">`);
                push_element($$renderer3, "label", 3014, 12);
                $$renderer3.push(`<input type="file"${attr("accept", field.accept ?? "image/*")} class="hidden-file svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}/>`);
                push_element($$renderer3, "input", 3015, 14);
                pop_element();
                $$renderer3.push(` ${escape_html(imagePreviews[field.name] ? "画像を変更" : "画像を選択")}</label>`);
                pop_element();
                $$renderer3.push(` `);
                if (getValue(field.name)) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<p class="file-name svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 3026, 14);
                  $$renderer3.push(`${escape_html(getValue(field.name))}</p>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (field.type === "formula") {
                $$renderer3.push("<!--[27-->");
                const expr = field.expression ?? "";
                const fmt = field.displayFormat;
                const formulaResult = (() => {
                  try {
                    const raw = new Function("values", "return (" + expr + ")")(values);
                    return applyDisplayFormat(raw, fmt);
                  } catch {
                    return "";
                  }
                })();
                $$renderer3.push(`<div class="formula-display svelte-xaj1ab"${attr("id", `f-${field.name}`)}>`);
                push_element($$renderer3, "div", 3040, 10);
                $$renderer3.push(`${escape_html(formulaResult)}</div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", formulaResult)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3043, 10);
                pop_element();
              } else if (field.type === "autocomplete") {
                $$renderer3.push("<!--[28-->");
                const suggestions = getAcSuggestions(field);
                $$renderer3.push(`<div class="search-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3048, 10);
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="text" class="input svelte-xaj1ab"${attr("placeholder", field.placeholder ?? "")}${attr("value", acText[field.name] ?? getValue(field.name))}${attr("disabled", !isFieldEditable(field), true)} autocomplete="off" role="combobox" aria-autocomplete="list"${attr("aria-expanded", acOpen[field.name] ?? false)}${attr_style("", {
                  "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                })}/>`);
                push_element($$renderer3, "input", 3049, 12);
                pop_element();
                $$renderer3.push(` `);
                if (acOpen[field.name] && suggestions.length > 0) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<ul class="search-dropdown svelte-xaj1ab">`);
                  push_element($$renderer3, "ul", 3086, 14);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_20 = ensure_array_like(suggestions);
                  for (let si = 0, $$length2 = each_array_20.length; si < $$length2; si++) {
                    let s = each_array_20[si];
                    $$renderer3.push(`<li class="svelte-xaj1ab">`);
                    push_element($$renderer3, "li", 3088, 18);
                    $$renderer3.push(`<button type="button"${attr_class("search-item svelte-xaj1ab", void 0, { "search-item-active": si === (acIdx[field.name] ?? -1) })}>`);
                    push_element($$renderer3, "button", 3089, 20);
                    $$renderer3.push(`${escape_html(s)}</button>`);
                    pop_element();
                    $$renderer3.push(`</li>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></ul>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3102, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "prefecture") {
                $$renderer3.push("<!--[29-->");
                const pf = field;
                const selectedPref = getValue(pf.cityField ? field.name + "_pref" : field.name).split(" ")[0] || getValue(field.name).split(" ")[0];
                $$renderer3.push(`<div class="pref-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3109, 10);
                $$renderer3.select(
                  {
                    id: `f-${field.name}`,
                    class: "input select",
                    disabled: !isFieldEditable(field),
                    value: selectedPref,
                    onchange: (e) => {
                      const pref = e.target.value;
                      if (pf.includeCity && pf.cityField) {
                        values = { ...values, [field.name]: pref, [pf.cityField]: "" };
                      } else if (pf.includeCity) {
                        values = { ...values, [field.name]: pref };
                      } else {
                        values = { ...values, [field.name]: pref };
                      }
                    },
                    style: ""
                  },
                  ($$renderer4) => {
                    $$renderer4.option(
                      { value: "", class: "" },
                      ($$renderer5) => {
                        push_element($$renderer5, "option", 3126, 14);
                        $$renderer5.push(`-- 都道府県 --`);
                        pop_element();
                      },
                      "svelte-xaj1ab"
                    );
                    $$renderer4.push(`<!--[-->`);
                    const each_array_21 = ensure_array_like(PREFECTURES);
                    for (let $$index_20 = 0, $$length2 = each_array_21.length; $$index_20 < $$length2; $$index_20++) {
                      let pref = each_array_21[$$index_20];
                      $$renderer4.option(
                        { value: pref, selected: selectedPref === pref, class: "" },
                        ($$renderer5) => {
                          push_element($$renderer5, "option", 3128, 16);
                          $$renderer5.push(`${escape_html(pref)}`);
                          pop_element();
                        },
                        "svelte-xaj1ab"
                      );
                    }
                    $$renderer4.push(`<!--]-->`);
                  },
                  "svelte-xaj1ab",
                  void 0,
                  {
                    "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                  }
                );
                $$renderer3.push(` `);
                if (pf.includeCity && selectedPref) {
                  $$renderer3.push("<!--[0-->");
                  const cities = PREF_CITIES[selectedPref] ?? [];
                  $$renderer3.select(
                    {
                      class: "input select",
                      disabled: !isFieldEditable(field),
                      value: pf.cityField ? getValue(pf.cityField) : getValue(field.name).split(" ")[1] ?? "",
                      onchange: (e) => {
                        const city = e.target.value;
                        if (pf.cityField) {
                          values = { ...values, [pf.cityField]: city };
                        } else {
                          values = { ...values, [field.name]: selectedPref + " " + city };
                        }
                      },
                      style: ""
                    },
                    ($$renderer4) => {
                      $$renderer4.option(
                        { value: "", class: "" },
                        ($$renderer5) => {
                          push_element($$renderer5, "option", 3146, 16);
                          $$renderer5.push(`-- 市区町村 --`);
                          pop_element();
                        },
                        "svelte-xaj1ab"
                      );
                      $$renderer4.push(`<!--[-->`);
                      const each_array_22 = ensure_array_like(cities);
                      for (let $$index_21 = 0, $$length2 = each_array_22.length; $$index_21 < $$length2; $$index_21++) {
                        let city = each_array_22[$$index_21];
                        $$renderer4.option(
                          {
                            value: city,
                            selected: (pf.cityField ? getValue(pf.cityField) : getValue(field.name).split(" ")[1] ?? "") === city,
                            class: ""
                          },
                          ($$renderer5) => {
                            push_element($$renderer5, "option", 3148, 18);
                            $$renderer5.push(`${escape_html(city)}`);
                            pop_element();
                          },
                          "svelte-xaj1ab"
                        );
                      }
                      $$renderer4.push(`<!--]-->`);
                    },
                    "svelte-xaj1ab",
                    void 0,
                    {
                      "font-size": field.inputSize ? `${field.inputSize}px` : void 0
                    }
                  );
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (field.type === "repeating_group") {
                let rgControl = function($$renderer4, gf, value, editable, setVal) {
                  validate_snippet_args($$renderer4);
                  if (gf.type === "textarea") {
                    $$renderer4.push("<!--[0-->");
                    $$renderer4.push(`<textarea class="input svelte-xaj1ab" rows="2"${attr("placeholder", gf.placeholder ?? "")}${attr("disabled", !editable, true)}>`);
                    push_element($$renderer4, "textarea", 3168, 14);
                    const $$body_1 = escape_html(value);
                    if ($$body_1) {
                      $$renderer4.push(`${$$body_1}`);
                    }
                    $$renderer4.push(`</textarea>`);
                    pop_element();
                  } else if (gf.type === "select" || gf.type === "prefecture") {
                    $$renderer4.push("<!--[1-->");
                    $$renderer4.select(
                      {
                        class: "input select",
                        disabled: !editable,
                        value,
                        onchange: (e) => setVal(e.target.value)
                      },
                      ($$renderer5) => {
                        $$renderer5.option(
                          { value: "", class: "" },
                          ($$renderer6) => {
                            push_element($$renderer6, "option", 3173, 16);
                            pop_element();
                          },
                          "svelte-xaj1ab"
                        );
                        $$renderer5.push(`<!--[-->`);
                        const each_array_23 = ensure_array_like(gf.type === "prefecture" ? PREFECTURES : gf.options ?? []);
                        for (let $$index_22 = 0, $$length2 = each_array_23.length; $$index_22 < $$length2; $$index_22++) {
                          let opt = each_array_23[$$index_22];
                          $$renderer5.option(
                            { value: opt, selected: value === opt, class: "" },
                            ($$renderer6) => {
                              push_element($$renderer6, "option", 3175, 18);
                              $$renderer6.push(`${escape_html(opt)}`);
                              pop_element();
                            },
                            "svelte-xaj1ab"
                          );
                        }
                        $$renderer5.push(`<!--]-->`);
                      },
                      "svelte-xaj1ab"
                    );
                  } else if (gf.type === "radio") {
                    $$renderer4.push("<!--[2-->");
                    $$renderer4.push(`<div class="rg-radio-group svelte-xaj1ab">`);
                    push_element($$renderer4, "div", 3179, 14);
                    $$renderer4.push(`<!--[-->`);
                    const each_array_24 = ensure_array_like(gf.options ?? []);
                    for (let $$index_23 = 0, $$length2 = each_array_24.length; $$index_23 < $$length2; $$index_23++) {
                      let opt = each_array_24[$$index_23];
                      $$renderer4.push(`<label class="rg-radio svelte-xaj1ab">`);
                      push_element($$renderer4, "label", 3181, 18);
                      $$renderer4.push(`<input type="radio"${attr("disabled", !editable, true)}${attr("checked", value === opt, true)} class="svelte-xaj1ab"/>`);
                      push_element($$renderer4, "input", 3182, 20);
                      pop_element();
                      $$renderer4.push(` ${escape_html(opt)}</label>`);
                      pop_element();
                    }
                    $$renderer4.push(`<!--]--></div>`);
                    pop_element();
                  } else if (gf.type === "checkbox") {
                    $$renderer4.push("<!--[3-->");
                    $$renderer4.push(`<label class="rg-checkbox svelte-xaj1ab">`);
                    push_element($$renderer4, "label", 3189, 14);
                    $$renderer4.push(`<input type="checkbox"${attr("disabled", !editable, true)}${attr("checked", value === "true", true)} class="svelte-xaj1ab"/>`);
                    push_element($$renderer4, "input", 3190, 16);
                    pop_element();
                    $$renderer4.push(` <span class="svelte-xaj1ab">`);
                    push_element($$renderer4, "span", 3192, 16);
                    $$renderer4.push(`${escape_html(gf.placeholder ?? "はい")}</span>`);
                    pop_element();
                    $$renderer4.push(`</label>`);
                    pop_element();
                  } else if (gf.type === "evaluation") {
                    $$renderer4.push("<!--[4-->");
                    $$renderer4.push(`<div class="rg-stars svelte-xaj1ab">`);
                    push_element($$renderer4, "div", 3195, 14);
                    $$renderer4.push(`<!--[-->`);
                    const each_array_25 = ensure_array_like(Array(gf.max ?? 5));
                    for (let si = 0, $$length2 = each_array_25.length; si < $$length2; si++) {
                      each_array_25[si];
                      $$renderer4.push(`<button type="button"${attr_class("rg-star svelte-xaj1ab", void 0, { "on": Number(value ?? 0) >= si + 1 })}${attr("disabled", !editable, true)}>`);
                      push_element($$renderer4, "button", 3197, 18);
                      $$renderer4.push(`★</button>`);
                      pop_element();
                    }
                    $$renderer4.push(`<!--]--></div>`);
                    pop_element();
                  } else if (gf.type === "slider") {
                    $$renderer4.push("<!--[5-->");
                    $$renderer4.push(`<div class="rg-slider svelte-xaj1ab">`);
                    push_element($$renderer4, "div", 3202, 14);
                    $$renderer4.push(`<input type="range"${attr("min", gf.min ?? 0)}${attr("max", gf.max ?? 100)}${attr("step", gf.step ?? 1)}${attr("value", value || String(gf.min ?? 0))}${attr("disabled", !editable, true)} class="svelte-xaj1ab"/>`);
                    push_element($$renderer4, "input", 3203, 16);
                    pop_element();
                    $$renderer4.push(` <span class="rg-slider-val svelte-xaj1ab">`);
                    push_element($$renderer4, "span", 3206, 16);
                    $$renderer4.push(`${escape_html(value || (gf.min ?? 0))}</span>`);
                    pop_element();
                    $$renderer4.push(`</div>`);
                    pop_element();
                  } else {
                    $$renderer4.push("<!--[-1-->");
                    $$renderer4.push(`<input class="input svelte-xaj1ab"${attr("type", gf.type === "number" ? "number" : gf.type === "date" ? "date" : gf.type === "time" ? "time" : gf.type === "email_input" ? "email" : gf.type === "phone" ? "tel" : gf.type === "url" ? "url" : "text")}${attr("value", value)}${attr("placeholder", gf.placeholder ?? "")}${attr("min", gf.min)}${attr("max", gf.max)}${attr("step", gf.step)}${attr("disabled", !editable, true)}/>`);
                    push_element($$renderer4, "input", 3209, 14);
                    pop_element();
                  }
                  $$renderer4.push(`<!--]-->`);
                };
                $$renderer3.push("<!--[30-->");
                const rgf = field;
                const rgRows = getRepeatRows(field.name);
                const isChat = rgf.layout === "chat";
                const rgEditable = definition.mode !== "viewonly";
                const rgMode = rgf.buttonMode ?? "add";
                const rgMaxReached = !!rgf.maxRows && rgRows.length >= rgf.maxRows;
                prevent_snippet_stringification(rgControl);
                $$renderer3.push(`<div${attr_class("rg-wrap svelte-xaj1ab", void 0, { "rg-chat": isChat })}>`);
                push_element($$renderer3, "div", 3217, 10);
                $$renderer3.push(`<!--[-->`);
                const each_array_26 = ensure_array_like(rgRows);
                for (let ri = 0, $$length2 = each_array_26.length; ri < $$length2; ri++) {
                  let row = each_array_26[ri];
                  $$renderer3.push(`<div${attr_class("rg-block svelte-xaj1ab", void 0, { "rg-block-chat": isChat, "rg-committed": rgMode !== "add" })}>`);
                  push_element($$renderer3, "div", 3220, 14);
                  if (isChat) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="rg-block-head svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 3221, 28);
                    $$renderer3.push(`#${escape_html(ri + 1)}</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> <div class="rg-fields svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3222, 16);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_27 = ensure_array_like(rgf.groupFields ?? []);
                  for (let $$index_25 = 0, $$length3 = each_array_27.length; $$index_25 < $$length3; $$index_25++) {
                    let gf = each_array_27[$$index_25];
                    $$renderer3.push(`<div class="rg-cell svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 3224, 20);
                    $$renderer3.push(`<span class="rg-cell-label svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 3225, 22);
                    $$renderer3.push(`${escape_html(gf.label)}`);
                    if (gf.required) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<span class="rg-req svelte-xaj1ab">`);
                      push_element($$renderer3, "span", 3225, 77);
                      $$renderer3.push(`*</span>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--></span>`);
                    pop_element();
                    $$renderer3.push(` `);
                    rgControl($$renderer3, gf, row[gf.name] ?? "", rgMode === "add" && rgEditable, (v) => updateRepeatCell(field.name, ri, gf.name, v));
                    $$renderer3.push(`<!----></div>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (rgMode === "add" && rgEditable) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<button type="button" class="rg-remove svelte-xaj1ab"${attr("disabled", rgRows.length <= (rgf.minRows ?? 0), true)}>`);
                    push_element($$renderer3, "button", 3231, 18);
                    $$renderer3.push(`${escape_html(rgf.removeLabel ?? "削除")}</button>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--> `);
                if (rgMode === "add") {
                  $$renderer3.push("<!--[0-->");
                  if (rgEditable && !rgMaxReached) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<button type="button" class="rg-add svelte-xaj1ab">`);
                    push_element($$renderer3, "button", 3241, 16);
                    $$renderer3.push(`＋ ${escape_html(rgf.addLabel ?? "追加")}</button>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]-->`);
                } else if (rgEditable && !rgMaxReached) {
                  $$renderer3.push("<!--[1-->");
                  $$renderer3.push(`<div${attr_class("rg-block rg-block-working svelte-xaj1ab", void 0, { "rg-block-chat": isChat })}>`);
                  push_element($$renderer3, "div", 3245, 14);
                  if (isChat) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="rg-block-head rg-working-head svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 3246, 28);
                    $$renderer3.push(`入力</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> <div class="rg-fields svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3247, 16);
                  $$renderer3.push(`<!--[-->`);
                  const each_array_28 = ensure_array_like(rgf.groupFields ?? []);
                  for (let $$index_27 = 0, $$length2 = each_array_28.length; $$index_27 < $$length2; $$index_27++) {
                    let gf = each_array_28[$$index_27];
                    $$renderer3.push(`<div class="rg-cell svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 3249, 20);
                    $$renderer3.push(`<span class="rg-cell-label svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 3250, 22);
                    $$renderer3.push(`${escape_html(gf.label)}`);
                    if (gf.required) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<span class="rg-req svelte-xaj1ab">`);
                      push_element($$renderer3, "span", 3250, 77);
                      $$renderer3.push(`*</span>`);
                      pop_element();
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--></span>`);
                    pop_element();
                    $$renderer3.push(` `);
                    rgControl($$renderer3, gf, getRepeatDraft(field.name)[gf.name] ?? "", true, (v) => updateRepeatDraft(field.name, gf.name, v));
                    $$renderer3.push(`<!----></div>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="rg-add rg-commit svelte-xaj1ab"${attr("disabled", isRepeatDraftEmpty(field.name) || repeatBusy[field.name], true)}>`);
                  push_element($$renderer3, "button", 3255, 16);
                  if (repeatBusy[field.name]) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`保存中…`);
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    $$renderer3.push(`${escape_html(rgMode === "save" ? rgf.addLabel ?? "保存" : rgf.addLabel ?? "セット")}`);
                  }
                  $$renderer3.push(`<!--]--></button>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (repeatError[field.name]) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<p class="rg-error svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 3261, 43);
                    $$renderer3.push(`${escape_html(repeatError[field.name])}</p>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> `);
                  {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]-->`);
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", JSON.stringify(rgRows))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3267, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (field.type === "gdpr_consent") {
                $$renderer3.push("<!--[31-->");
                const gf = field;
                $$renderer3.push(`<label class="gdpr-label svelte-xaj1ab">`);
                push_element($$renderer3, "label", 3273, 10);
                $$renderer3.push(`<input type="checkbox"${attr("name", field.name)}${attr("checked", getValue(field.name) === "true", true)}${attr("disabled", !isFieldEditable(field), true)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3274, 12);
                pop_element();
                $$renderer3.push(` <span class="svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3281, 12);
                $$renderer3.push(`${escape_html(gf.consentText ?? field.label)} `);
                if (gf.policyUrl) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`（<a${attr("href", gf.policyUrl)} target="_blank" class="gdpr-link svelte-xaj1ab">`);
                  push_element($$renderer3, "a", 3284, 17);
                  $$renderer3.push(`プライバシーポリシー</a>`);
                  pop_element();
                  $$renderer3.push(`）`);
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></span>`);
                pop_element();
                $$renderer3.push(`</label>`);
                pop_element();
              } else if (isSignatureField(field)) {
                $$renderer3.push("<!--[32-->");
                const sf = field;
                const w = sf.canvasWidth ?? 400;
                const h = sf.canvasHeight ?? 200;
                $$renderer3.push(`<div class="sig-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3294, 10);
                $$renderer3.push(`<canvas${attr("id", `f-${field.name}`)}${attr("width", w)}${attr("height", h)} class="sig-canvas svelte-xaj1ab"${attr_style("", {
                  border: "1px solid #d1d5db",
                  "border-radius": "6px",
                  "touch-action": "none",
                  cursor: isFieldEditable(field) ? "crosshair" : "not-allowed"
                })}>`);
                push_element($$renderer3, "canvas", 3295, 12);
                $$renderer3.push(`</canvas>`);
                pop_element();
                $$renderer3.push(` <div class="sig-actions svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3332, 12);
                $$renderer3.push(`<button type="button" class="btn-xs svelte-xaj1ab">`);
                push_element($$renderer3, "button", 3333, 14);
                $$renderer3.push(`クリア</button>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3339, 12);
                pop_element();
                $$renderer3.push(` `);
                if (getValue(field.name) && sf.showPreview) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<img${attr("src", getValue(field.name))} alt="署名プレビュー" class="sig-preview svelte-xaj1ab"/>`);
                  push_element($$renderer3, "img", 3341, 14);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (isRichTextField(field)) {
                $$renderer3.push("<!--[33-->");
                $$renderer3.push(`<div class="rt-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3347, 10);
                $$renderer3.push(`<div${attr("id", `f-${field.name}`)} class="rt-editor input svelte-xaj1ab"${attr("contenteditable", isFieldEditable(field) ? "true" : "false")}${attr_style("", {
                  "min-height": field.minHeight ? `${field.minHeight}px` : "120px"
                })}>`);
                push_element($$renderer3, "div", 3348, 12);
                $$renderer3.push(`${html(getValue(field.name) || "")}</div>`);
                pop_element();
                $$renderer3.push(` `);
                if (!viewonly()) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<div class="rt-toolbar svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3358, 14);
                  $$renderer3.push(`<button type="button" class="rt-btn svelte-xaj1ab" title="太字">`);
                  push_element($$renderer3, "button", 3359, 16);
                  $$renderer3.push(`B</button>`);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="rt-btn svelte-xaj1ab" title="斜体"${attr_style("", { "font-style": "italic" })}>`);
                  push_element($$renderer3, "button", 3360, 16);
                  $$renderer3.push(`I</button>`);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="rt-btn svelte-xaj1ab" title="下線"${attr_style("", { "text-decoration": "underline" })}>`);
                  push_element($$renderer3, "button", 3361, 16);
                  $$renderer3.push(`U</button>`);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="rt-btn svelte-xaj1ab" title="リスト">`);
                  push_element($$renderer3, "button", 3362, 16);
                  $$renderer3.push(`•</button>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3365, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isMatrixField(field)) {
                $$renderer3.push("<!--[34-->");
                const mf = field;
                $$renderer3.push(`<div class="matrix-wrap overflow-x-auto svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3371, 10);
                $$renderer3.push(`<table class="matrix-table svelte-xaj1ab">`);
                push_element($$renderer3, "table", 3372, 12);
                $$renderer3.push(`<thead class="svelte-xaj1ab">`);
                push_element($$renderer3, "thead", 3373, 14);
                $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                push_element($$renderer3, "tr", 3374, 16);
                $$renderer3.push(`<th class="svelte-xaj1ab">`);
                push_element($$renderer3, "th", 3375, 18);
                $$renderer3.push(`</th>`);
                pop_element();
                $$renderer3.push(`<!--[-->`);
                const each_array_29 = ensure_array_like(mf.columns ?? []);
                for (let $$index_28 = 0, $$length2 = each_array_29.length; $$index_28 < $$length2; $$index_28++) {
                  let col = each_array_29[$$index_28];
                  $$renderer3.push(`<th class="matrix-col svelte-xaj1ab">`);
                  push_element($$renderer3, "th", 3377, 20);
                  $$renderer3.push(`${escape_html(col)}</th>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></tr>`);
                pop_element();
                $$renderer3.push(`</thead>`);
                pop_element();
                $$renderer3.push(`<tbody class="svelte-xaj1ab">`);
                push_element($$renderer3, "tbody", 3381, 14);
                $$renderer3.push(`<!--[-->`);
                const each_array_30 = ensure_array_like(mf.rows ?? []);
                for (let $$index_30 = 0, $$length2 = each_array_30.length; $$index_30 < $$length2; $$index_30++) {
                  let row = each_array_30[$$index_30];
                  const matrixKey = `${field.name}__${row}`;
                  const curVal = getValue(matrixKey);
                  $$renderer3.push(`<tr class="svelte-xaj1ab">`);
                  push_element($$renderer3, "tr", 3385, 18);
                  $$renderer3.push(`<td class="matrix-row-label svelte-xaj1ab">`);
                  push_element($$renderer3, "td", 3386, 20);
                  $$renderer3.push(`${escape_html(row)}</td>`);
                  pop_element();
                  $$renderer3.push(`<!--[-->`);
                  const each_array_31 = ensure_array_like(mf.columns ?? []);
                  for (let $$index_29 = 0, $$length3 = each_array_31.length; $$index_29 < $$length3; $$index_29++) {
                    let col = each_array_31[$$index_29];
                    $$renderer3.push(`<td class="matrix-cell svelte-xaj1ab">`);
                    push_element($$renderer3, "td", 3388, 22);
                    $$renderer3.push(`<input${attr("type", mf.inputType === "checkbox" ? "checkbox" : "radio")}${attr("name", matrixKey)}${attr("value", col)}${attr(
                      "checked",
                      mf.inputType === "checkbox" ? (getValue(matrixKey) ?? "").split(",").includes(col) : curVal === col,
                      true
                    )}${attr("disabled", !isFieldEditable(field), true)} class="svelte-xaj1ab"/>`);
                    push_element($$renderer3, "input", 3389, 24);
                    pop_element();
                    $$renderer3.push(`</td>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]--></tr>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></tbody>`);
                pop_element();
                $$renderer3.push(`</table>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isRankingField(field)) {
                $$renderer3.push("<!--[35-->");
                const rf = field;
                const rankItems = (() => {
                  const saved = getValue(field.name);
                  if (saved) {
                    try {
                      return JSON.parse(saved);
                    } catch {
                    }
                  }
                  return rf.items ?? [];
                })();
                $$renderer3.push(`<div class="rank-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3426, 10);
                $$renderer3.push(`<!--[-->`);
                const each_array_32 = ensure_array_like(rankItems);
                for (let idx = 0, $$length2 = each_array_32.length; idx < $$length2; idx++) {
                  let item = each_array_32[idx];
                  $$renderer3.push(`<div class="rank-item svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3428, 14);
                  $$renderer3.push(`<span class="rank-num svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3429, 16);
                  $$renderer3.push(`${escape_html(idx + 1)}</span>`);
                  pop_element();
                  $$renderer3.push(` <span class="rank-label svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3430, 16);
                  $$renderer3.push(`${escape_html(item)}</span>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (isFieldEditable(field)) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<div class="rank-btns svelte-xaj1ab">`);
                    push_element($$renderer3, "div", 3432, 18);
                    $$renderer3.push(`<button type="button" class="btn-xs svelte-xaj1ab"${attr("disabled", idx === 0, true)}>`);
                    push_element($$renderer3, "button", 3433, 20);
                    $$renderer3.push(`↑</button>`);
                    pop_element();
                    $$renderer3.push(` <button type="button" class="btn-xs svelte-xaj1ab"${attr("disabled", idx === rankItems.length - 1, true)}>`);
                    push_element($$renderer3, "button", 3439, 20);
                    $$renderer3.push(`↓</button>`);
                    pop_element();
                    $$renderer3.push(`</div>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", JSON.stringify(rankItems))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3449, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isGeolocationField(field)) {
                $$renderer3.push("<!--[36-->");
                const geoVal = getValue(field.name);
                $$renderer3.push(`<div class="geo-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3456, 10);
                if (geoVal) {
                  $$renderer3.push("<!--[0-->");
                  const parsed = (() => {
                    try {
                      return JSON.parse(geoVal);
                    } catch {
                      return null;
                    }
                  })();
                  if (parsed) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<p class="geo-result svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 3460, 16);
                    $$renderer3.push(`緯度: ${escape_html(parsed.lat?.toFixed(6))}, 経度: ${escape_html(parsed.lng?.toFixed(6))} `);
                    if (parsed.address) {
                      $$renderer3.push("<!--[0-->");
                      $$renderer3.push(`<br class="svelte-xaj1ab"/>`);
                      push_element($$renderer3, "br", 3462, 38);
                      pop_element();
                      $$renderer3.push(`${escape_html(parsed.address)}`);
                    } else {
                      $$renderer3.push("<!--[-1-->");
                    }
                    $$renderer3.push(`<!--]--></p>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    $$renderer3.push(`<p class="geo-result svelte-xaj1ab">`);
                    push_element($$renderer3, "p", 3465, 16);
                    $$renderer3.push(`${escape_html(geoVal)}</p>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]-->`);
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<p class="geo-placeholder text-sm text-gray-400 svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 3468, 14);
                  $$renderer3.push(`位置情報が未取得です</p>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--> `);
                if (isFieldEditable(field) && !viewonly()) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<button type="button" class="btn-xs svelte-xaj1ab">`);
                  push_element($$renderer3, "button", 3471, 14);
                  $$renderer3.push(`現在地を取得</button>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", geoVal)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3492, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isUnitConvertField(field)) {
                $$renderer3.push("<!--[37-->");
                const uf = field;
                const rawv = getValue(field.name);
                const conv = rawv !== "" && !isNaN(Number(rawv)) ? (Number(rawv) * (uf.factor ?? 1)).toFixed(uf.decimals ?? 2) : "";
                $$renderer3.push(`<div class="unit-convert svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3500, 10);
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="number" class="input input-sm unit-input svelte-xaj1ab"${attr("name", field.name)}${attr("value", rawv)}${attr("placeholder", field.placeholder ?? "")}${attr("disabled", !isFieldEditable(field), true)}/>`);
                push_element($$renderer3, "input", 3501, 12);
                pop_element();
                $$renderer3.push(` `);
                if (uf.fromUnit) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="unit-tag svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3504, 29);
                  $$renderer3.push(`${escape_html(uf.fromUnit)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <span class="unit-arrow svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3505, 12);
                $$renderer3.push(`→</span>`);
                pop_element();
                $$renderer3.push(` <span class="unit-result svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3506, 12);
                $$renderer3.push(`${escape_html(conv || "—")}</span>`);
                pop_element();
                $$renderer3.push(` `);
                if (uf.toUnit) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="unit-tag svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3507, 27);
                  $$renderer3.push(`${escape_html(uf.toUnit)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (isCardChoiceField(field)) {
                $$renderer3.push("<!--[38-->");
                const ccf = field;
                const multi = field.type === "card_checkbox";
                $$renderer3.push(`<div class="card-choice svelte-xaj1ab"${attr_style("", { "--card-min": `${ccf.cardMinWidth ?? 140}px` })}>`);
                push_element($$renderer3, "div", 3514, 10);
                $$renderer3.push(`<!--[-->`);
                const each_array_33 = ensure_array_like(ccf.options ?? []);
                for (let oi = 0, $$length2 = each_array_33.length; oi < $$length2; oi++) {
                  let opt = each_array_33[oi];
                  const sel = multi ? Array.isArray(values[field.name]) ? values[field.name].includes(opt) : false : getValue(field.name) === opt;
                  $$renderer3.push(`<button type="button"${attr_class("choice-card svelte-xaj1ab", void 0, { "selected": sel })}${attr("disabled", !isFieldEditable(field), true)}${attr("aria-pressed", sel)}>`);
                  push_element($$renderer3, "button", 3519, 14);
                  if (ccf.optionImages?.[oi]) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<img${attr("src", ccf.optionImages[oi])}${attr("alt", opt)} class="choice-card-img svelte-xaj1ab" loading="lazy"/>`);
                    push_element($$renderer3, "img", 3530, 44);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--> <span class="choice-card-label svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3531, 16);
                  $$renderer3.push(`${escape_html(opt)}</span>`);
                  pop_element();
                  $$renderer3.push(` `);
                  if (ccf.optionDescriptions?.[oi]) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<span class="choice-card-desc svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 3532, 50);
                    $$renderer3.push(`${escape_html(ccf.optionDescriptions[oi])}</span>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]--></button>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
                $$renderer3.push(` `);
                if (!multi) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                  push_element($$renderer3, "input", 3537, 12);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              } else if (isSegmentedField(field)) {
                $$renderer3.push("<!--[39-->");
                const sgf = field;
                $$renderer3.push(`<div class="segmented svelte-xaj1ab" role="radiogroup">`);
                push_element($$renderer3, "div", 3543, 10);
                $$renderer3.push(`<!--[-->`);
                const each_array_34 = ensure_array_like(sgf.options ?? []);
                for (let $$index_33 = 0, $$length2 = each_array_34.length; $$index_33 < $$length2; $$index_33++) {
                  let opt = each_array_34[$$index_33];
                  $$renderer3.push(`<button type="button"${attr_class("seg-btn svelte-xaj1ab", void 0, { "active": getValue(field.name) === opt })}${attr("disabled", !isFieldEditable(field), true)}>`);
                  push_element($$renderer3, "button", 3545, 14);
                  $$renderer3.push(`${escape_html(opt)}</button>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3552, 10);
                pop_element();
              } else if (isInlineDateField(field)) {
                $$renderer3.push("<!--[40-->");
                const cal = buildCalendar(field.name, getValue(field.name));
                const selDate = getValue(field.name);
                $$renderer3.push(`<div class="inline-date svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3558, 10);
                $$renderer3.push(`<div class="cal svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3559, 12);
                $$renderer3.push(`<div class="cal-head svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3560, 14);
                $$renderer3.push(`<button type="button" class="cal-nav svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)} aria-label="前月">`);
                push_element($$renderer3, "button", 3561, 16);
                $$renderer3.push(`‹</button>`);
                pop_element();
                $$renderer3.push(` <span class="cal-title svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3563, 16);
                $$renderer3.push(`${escape_html(cal.title)}</span>`);
                pop_element();
                $$renderer3.push(` <button type="button" class="cal-nav svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)} aria-label="翌月">`);
                push_element($$renderer3, "button", 3564, 16);
                $$renderer3.push(`›</button>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(` <div class="cal-grid svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3567, 14);
                $$renderer3.push(`<!--[-->`);
                const each_array_35 = ensure_array_like(["日", "月", "火", "水", "木", "金", "土"]);
                for (let $$index_34 = 0, $$length2 = each_array_35.length; $$index_34 < $$length2; $$index_34++) {
                  let d = each_array_35[$$index_34];
                  $$renderer3.push(`<span class="cal-dow svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3568, 58);
                  $$renderer3.push(`${escape_html(d)}</span>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--> <!--[-->`);
                const each_array_36 = ensure_array_like(cal.cells);
                for (let $$index_35 = 0, $$length2 = each_array_36.length; $$index_35 < $$length2; $$index_35++) {
                  let c = each_array_36[$$index_35];
                  if (c) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<button type="button"${attr_class("cal-day svelte-xaj1ab", void 0, { "cal-sel": c === selDate })}${attr("disabled", !isFieldEditable(field), true)}>`);
                    push_element($$renderer3, "button", 3571, 20);
                    $$renderer3.push(`${escape_html(Number(c.slice(8, 10)))}</button>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    $$renderer3.push(`<span class="cal-empty svelte-xaj1ab">`);
                    push_element($$renderer3, "span", 3576, 25);
                    $$renderer3.push(`</span>`);
                    pop_element();
                  }
                  $$renderer3.push(`<!--]-->`);
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", selDate)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3580, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isRangeSliderField(field)) {
                $$renderer3.push("<!--[41-->");
                const rsf = field;
                const pair = rangePair(field.name, rsf);
                $$renderer3.push(`<div class="range-slider svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3587, 10);
                $$renderer3.push(`<input type="range" class="range-input range-lo svelte-xaj1ab"${attr("min", rsf.min ?? 0)}${attr("max", rsf.max ?? 100)}${attr("step", rsf.step ?? 1)}${attr("value", pair[0])}${attr("disabled", !isFieldEditable(field), true)}/>`);
                push_element($$renderer3, "input", 3588, 12);
                pop_element();
                $$renderer3.push(` <input type="range" class="range-input range-hi svelte-xaj1ab"${attr("min", rsf.min ?? 0)}${attr("max", rsf.max ?? 100)}${attr("step", rsf.step ?? 1)}${attr("value", pair[1])}${attr("disabled", !isFieldEditable(field), true)}/>`);
                push_element($$renderer3, "input", 3591, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(` `);
                if (rsf.showValue !== false) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<div class="range-values svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3596, 12);
                  $$renderer3.push(`${escape_html(pair[0])}${escape_html(rsf.unit ?? "")} 〜 ${escape_html(pair[1])}${escape_html(rsf.unit ?? "")}</div>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", `${pair[0]},${pair[1]}`)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3598, 10);
                pop_element();
              } else if (isCameraField(field)) {
                $$renderer3.push("<!--[42-->");
                const cmf = field;
                $$renderer3.push(`<div class="camera-field svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3603, 10);
                $$renderer3.push(`<input${attr("id", `f-${field.name}`)} type="file" accept="image/*"${attr("capture", cmf.facingMode ?? "environment")}${attr("disabled", !isFieldEditable(field), true)} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3604, 12);
                pop_element();
                $$renderer3.push(` `);
                if (getValue(field.name)) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<img${attr("src", getValue(field.name))} alt="撮影画像" class="camera-preview svelte-xaj1ab"/>`);
                  push_element($$renderer3, "img", 3608, 14);
                  pop_element();
                  $$renderer3.push(` `);
                  if (isFieldEditable(field)) {
                    $$renderer3.push("<!--[0-->");
                    $$renderer3.push(`<button type="button" class="btn-xs svelte-xaj1ab">`);
                    push_element($$renderer3, "button", 3610, 16);
                    $$renderer3.push(`削除</button>`);
                    pop_element();
                  } else {
                    $$renderer3.push("<!--[-1-->");
                  }
                  $$renderer3.push(`<!--]-->`);
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3613, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isCanvasDrawField(field)) {
                $$renderer3.push("<!--[43-->");
                const cdf = field;
                const cw = cdf.canvasWidth ?? 400;
                const ch = cdf.canvasHeight ?? 300;
                $$renderer3.push(`<div class="canvas-draw svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3621, 10);
                $$renderer3.push(`<canvas${attr("id", `f-${field.name}`)}${attr("width", cw)}${attr("height", ch)} class="draw-canvas svelte-xaj1ab"${attr_style("", {
                  background: cdf.backgroundColor ?? "#ffffff",
                  "touch-action": "none",
                  cursor: isFieldEditable(field) ? "crosshair" : "not-allowed"
                })}>`);
                push_element($$renderer3, "canvas", 3622, 12);
                $$renderer3.push(`</canvas>`);
                pop_element();
                $$renderer3.push(` <div class="draw-actions svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3652, 12);
                $$renderer3.push(`<button type="button" class="btn-xs svelte-xaj1ab">`);
                push_element($$renderer3, "button", 3653, 14);
                $$renderer3.push(`クリア</button>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3659, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isScanField(field)) {
                $$renderer3.push("<!--[44-->");
                $$renderer3.push(`<div class="scan-field svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3665, 10);
                if (scanActive[field.name]) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<video${attr("id", `scan-${field.name}`)} class="scan-video svelte-xaj1ab" autoplay="" playsinline="" muted="">`);
                  push_element($$renderer3, "video", 3668, 14);
                  $$renderer3.push(`</video>`);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="btn-xs svelte-xaj1ab">`);
                  push_element($$renderer3, "button", 3669, 14);
                  $$renderer3.push(`停止</button>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<button type="button" class="btn-scan svelte-xaj1ab"${attr("disabled", !isFieldEditable(field), true)}>`);
                  push_element($$renderer3, "button", 3671, 14);
                  $$renderer3.push(`📷 ${escape_html(field.type === "qr_scan" ? "QRコード" : "バーコード")}をスキャン</button>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--> `);
                if (scanError[field.name]) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<p class="scan-error svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 3676, 39);
                  $$renderer3.push(`${escape_html(scanError[field.name])}</p>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> `);
                if (getValue(field.name)) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<p class="scan-result svelte-xaj1ab">`);
                  push_element($$renderer3, "p", 3677, 38);
                  $$renderer3.push(`読取結果: ${escape_html(getValue(field.name))}</p>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3678, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isColorPickerField(field)) {
                $$renderer3.push("<!--[45-->");
                const cpf = field;
                $$renderer3.push(`<div class="color-picker-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3684, 10);
                $$renderer3.push(`<input type="color"${attr("id", `f-${field.name}`)}${attr("name", field.name)}${attr("value", getValue(field.name) || cpf.defaultColor || "#6366f1")}${attr("disabled", !isFieldEditable(field), true)} class="color-input svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3685, 12);
                pop_element();
                $$renderer3.push(` <span class="color-preview-label svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3692, 12);
                $$renderer3.push(`${escape_html(getValue(field.name) || cpf.defaultColor || "#6366f1")}</span>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isEmojiPickerField(field)) {
                $$renderer3.push("<!--[46-->");
                const EMOJIS = [
                  "😀",
                  "😂",
                  "😍",
                  "🥰",
                  "😎",
                  "🤩",
                  "🥳",
                  "😢",
                  "😡",
                  "😱",
                  "👍",
                  "👎",
                  "❤️",
                  "💯",
                  "🔥",
                  "⭐",
                  "🎉",
                  "🎊",
                  "✅",
                  "❌",
                  "🌟",
                  "💡",
                  "📌",
                  "🔔",
                  "💬",
                  "📧",
                  "📞",
                  "🔒",
                  "🔑",
                  "🚀",
                  "🌈",
                  "🍀",
                  "🎯",
                  "💪",
                  "🙏"
                ];
                $$renderer3.push(`<div class="emoji-picker-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3699, 10);
                $$renderer3.push(`<div class="emoji-selected svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3700, 12);
                $$renderer3.push(`${escape_html(getValue(field.name) || "—")}</div>`);
                pop_element();
                $$renderer3.push(` <div class="emoji-grid svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3701, 12);
                $$renderer3.push(`<!--[-->`);
                const each_array_37 = ensure_array_like(EMOJIS);
                for (let $$index_36 = 0, $$length2 = each_array_37.length; $$index_36 < $$length2; $$index_36++) {
                  let em = each_array_37[$$index_36];
                  $$renderer3.push(`<button type="button"${attr_class("emoji-btn svelte-xaj1ab", void 0, { "active": getValue(field.name) === em })}${attr("disabled", !isFieldEditable(field), true)}>`);
                  push_element($$renderer3, "button", 3703, 16);
                  $$renderer3.push(`${escape_html(em)}</button>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
                $$renderer3.push(` <input type="hidden"${attr("name", field.name)}${attr("value", getValue(field.name))} class="svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3710, 12);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isWeekPickerField(field)) {
                $$renderer3.push("<!--[47-->");
                const wpf = field;
                $$renderer3.push(`<input type="week"${attr("id", `f-${field.name}`)}${attr("name", field.name)}${attr("value", getValue(field.name))}${attr("min", wpf.minWeek)}${attr("max", wpf.maxWeek)}${attr("disabled", !isFieldEditable(field), true)} class="input svelte-xaj1ab"/>`);
                push_element($$renderer3, "input", 3716, 10);
                pop_element();
              } else if (isIframeBlockField(field)) {
                $$renderer3.push("<!--[48-->");
                const ifrf = field;
                if (ifrf.src) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<iframe${attr("src", ifrf.src)}${attr("title", ifrf.label)} width="100%"${attr("height", ifrf.height ?? 400)}${attr("scrolling", ifrf.scrolling !== false ? "yes" : "no")} frameborder="0" class="iframe-block svelte-xaj1ab" sandbox="allow-scripts allow-same-origin allow-forms allow-popups">`);
                  push_element($$renderer3, "iframe", 3730, 12);
                  $$renderer3.push(`</iframe>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<div class="placeholder-box svelte-xaj1ab">`);
                  push_element($$renderer3, "div", 3741, 12);
                  $$renderer3.push(`🔗 ${escape_html(ifrf.label)}（URL未設定）</div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]-->`);
              } else if (isLatexBlockField(field)) {
                $$renderer3.push("<!--[49-->");
                const lxf = field;
                $$renderer3.push(`<div class="latex-block svelte-xaj1ab"${attr("data-formula", lxf.formula ?? "")}${attr("data-display", lxf.displayMode ? "1" : "0")}>`);
                push_element($$renderer3, "div", 3747, 10);
                if (lxf.formula) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="latex-raw svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3749, 14);
                  $$renderer3.push(`\\(${escape_html(lxf.formula)}\\)</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                  $$renderer3.push(`<span class="placeholder-text svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3751, 14);
                  $$renderer3.push(`（数式未設定）</span>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (isCodeBlockField(field)) {
                $$renderer3.push("<!--[50-->");
                const cbf = field;
                $$renderer3.push(`<div class="code-block-wrap svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3758, 10);
                if (cbf.language) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="code-lang-badge svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3760, 14);
                  $$renderer3.push(`${escape_html(cbf.language)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--> <pre class="code-block svelte-xaj1ab">`);
                push_element($$renderer3, "pre", 3762, 12);
                $$renderer3.push(`<code class="svelte-xaj1ab">`);
                push_element($$renderer3, "code", 3762, 36);
                $$renderer3.push(`${escape_html(cbf.code ?? "")}</code>`);
                pop_element();
                $$renderer3.push(`</pre>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else if (isLastModifierField(field)) {
                $$renderer3.push("<!--[51-->");
                $$renderer3.push(`<div class="last-modifier-display svelte-xaj1ab">`);
                push_element($$renderer3, "div", 3767, 10);
                $$renderer3.push(`<span class="lm-icon svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3768, 12);
                $$renderer3.push(`✏️</span>`);
                pop_element();
                $$renderer3.push(` <span class="lm-text svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3769, 12);
                $$renderer3.push(`${escape_html(definition._lastModifiedBy ?? "—")}</span>`);
                pop_element();
                $$renderer3.push(` `);
                if (field.showDate !== false && definition._lastModifiedAt) {
                  $$renderer3.push("<!--[0-->");
                  $$renderer3.push(`<span class="lm-date svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3771, 14);
                  $$renderer3.push(`${escape_html(definition._lastModifiedAt)}</span>`);
                  pop_element();
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              } else if (isTypingTextField(field)) {
                $$renderer3.push("<!--[52-->");
                const ttf = field;
                $$renderer3.push(`<!---->`);
                {
                  $$renderer3.push(`<div class="typing-text svelte-xaj1ab"${attr("data-texts", JSON.stringify(ttf.texts ?? [ttf.label]))}${attr("data-speed", ttf.speed ?? 60)}${attr("data-loop", ttf.loop !== false ? "1" : "0")}${attr("aria-label", ttf.label)}>`);
                  push_element($$renderer3, "div", 3779, 12);
                  $$renderer3.push(`<span class="typing-cursor svelte-xaj1ab">`);
                  push_element($$renderer3, "span", 3782, 14);
                  $$renderer3.push(`</span>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                }
                $$renderer3.push(`<!---->`);
              } else if (isAnimCounterField(field)) {
                $$renderer3.push("<!--[53-->");
                const acf = field;
                $$renderer3.push(`<div class="anim-counter svelte-xaj1ab"${attr("data-target", acf.targetValue ?? 0)}${attr("data-duration", acf.duration ?? 1500)}>`);
                push_element($$renderer3, "div", 3789, 10);
                $$renderer3.push(`<span class="counter-prefix svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3790, 12);
                $$renderer3.push(`${escape_html(acf.prefix ?? "")}</span>`);
                pop_element();
                $$renderer3.push(` <span class="counter-value svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3791, 12);
                $$renderer3.push(`0</span>`);
                pop_element();
                $$renderer3.push(` <span class="counter-suffix svelte-xaj1ab">`);
                push_element($$renderer3, "span", 3792, 12);
                $$renderer3.push(`${escape_html(acf.suffix ?? "")}</span>`);
                pop_element();
                $$renderer3.push(`</div>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (errors[field.name] || localErrors[field.name] || realtimeErrors[field.name]) {
                $$renderer3.push("<!--[0-->");
                const errMsg = errors[field.name] || localErrors[field.name] || realtimeErrors[field.name];
                $$renderer3.push(`<p${attr("id", `${field.name}-error`)} class="field-error svelte-xaj1ab" role="alert">`);
                push_element($$renderer3, "p", 3799, 10);
                $$renderer3.push(`${escape_html(field.errorMessage && !errors[field.name] ? field.errorMessage : errMsg)}</p>`);
                pop_element();
              } else if (warnings[field.name]) {
                $$renderer3.push("<!--[1-->");
                $$renderer3.push(`<p class="field-warn svelte-xaj1ab" role="status">`);
                push_element($$renderer3, "p", 3804, 10);
                $$renderer3.push(`⚠ ${escape_html(warnings[field.name])}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (field.helpText) {
                $$renderer3.push("<!--[0-->");
                $$renderer3.push(`<p class="field-help svelte-xaj1ab">`);
                push_element($$renderer3, "p", 3807, 10);
                $$renderer3.push(`${escape_html(field.helpText)}</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(` `);
        if (definition.showResetButton && definition.mode !== "viewonly") {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="reset-bar svelte-xaj1ab">`);
          push_element($$renderer3, "div", 3817, 2);
          $$renderer3.push(`<button type="button" class="reset-btn svelte-xaj1ab">`);
          push_element($$renderer3, "button", 3818, 4);
          $$renderer3.push(`${escape_html(definition.resetLabel ?? "リセット")}</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (definition.footerText) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="form-footer svelte-xaj1ab">`);
          push_element($$renderer3, "div", 3826, 2);
          $$renderer3.push(`${html(definition.footerText)}</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]-->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
      bind_props($$props, { values, api });
    },
    DynamicForm
  );
}
DynamicForm.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { DynamicForm as D };
//# sourceMappingURL=DynamicForm-CSjAw1b6.js.map

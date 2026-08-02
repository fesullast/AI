import { z } from 'zod';
import { eq, and, sql, desc } from 'drizzle-orm';
import { d as db, c as categories, f as formDefinitions, a as formEntries } from './index-CiCsy5kU.js';

const gridColumnSchema = z.object({
  name: z.string(),
  label: z.string(),
  type: z.enum(["text", "number", "date", "select"]),
  options: z.array(z.string()).optional(),
  width: z.number().optional(),
  sortable: z.boolean().optional(),
  filterable: z.boolean().optional()
});
const searchItemSchema = z.object({
  value: z.string(),
  label: z.string(),
  data: z.record(z.union([z.string(), z.number()])).optional()
});
const fillFieldSchema = z.object({ fieldName: z.string(), sourceKey: z.string() });
const baseFieldSchema = z.object({
  /** フォーム内一意キー: 英数字とアンダースコアのみ（差し込みタグのキーになる）*/
  name: z.string().min(1, "フィールド名は必須です").max(50, "フィールド名は50文字以内にしてください").regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/, "フィールド名は英字・数字・アンダースコアのみ使用可"),
  label: z.string().min(1, "ラベルは必須です").max(100),
  type: z.enum([
    "text",
    "number",
    "date",
    "select",
    "checkbox",
    "radio",
    "textarea",
    "url",
    "listbox",
    "datagrid",
    "tree",
    "file_search",
    "label",
    "image",
    "video",
    "form_link",
    "form_button",
    "url_button",
    "mail_button",
    "help_button",
    "tab",
    "time",
    "email_input",
    "phone",
    "slider",
    "spinner",
    "map",
    "voice",
    "weather",
    "chart",
    "count",
    "reaction",
    "evaluation",
    // 追加フィールド型（batch 2-10）
    "lookup",
    "file",
    "image_upload",
    "formula",
    "autocomplete",
    "prefecture",
    "repeating_group",
    "gdpr_consent",
    "signature",
    "rich_text",
    "matrix",
    "ranking",
    "geolocation",
    "unit_convert",
    "card_radio",
    "card_checkbox",
    "segmented",
    "inline_date",
    "range_slider",
    "camera",
    "canvas_draw",
    "qr_scan",
    "barcode_scan",
    "accordion",
    "card_group",
    "qr_display",
    "html_block",
    "static_table",
    "pdf_view",
    "section_header",
    "page_break"
  ]),
  required: z.boolean(),
  order: z.number().int().min(0),
  placeholder: z.string().max(200).optional(),
  // グリッド配置
  row: z.number().int().min(0).optional(),
  col: z.number().int().min(1).max(24).optional(),
  colSpan: z.number().int().min(1).max(24).optional(),
  rowSpan: z.number().int().min(1).max(80).optional(),
  // ピクセルオフセット
  offsetX: z.number().int().optional(),
  offsetY: z.number().int().optional(),
  // スタイル
  labelSize: z.number().int().min(8).max(72).optional(),
  inputSize: z.number().int().min(8).max(72).optional(),
  inputHeight: z.number().int().min(24).max(800).optional(),
  bgColor: z.string().max(30).optional(),
  // バリデーション補助
  errorMessage: z.string().max(200).optional(),
  condReq: z.union([
    // field_eq（既存・後方互換）
    z.object({ mode: z.literal("field_eq").optional(), field: z.string(), eq: z.string() }),
    // expr
    z.object({ mode: z.literal("expr"), expr: z.string().max(500) }),
    // user_role
    z.object({ mode: z.literal("user_role"), role: z.string().max(100), op: z.enum(["eq", "neq"]).optional() }),
    // db_exists
    z.object({ mode: z.literal("db_exists"), table: z.string().max(100), condColumn: z.string().max(100), condValue: z.string().max(200) }),
    // file_exists（フィールド自身の入力値をパスとしてチェック・追加設定不要）
    z.object({ mode: z.literal("file_exists") }),
    // folder_exists（フィールド自身の入力値をパスとしてチェック・追加設定不要）
    z.object({ mode: z.literal("folder_exists") }),
    // server_ping（フィールド自身の入力値を host または host:port として使用）
    z.object({ mode: z.literal("server_ping"), port: z.number().int().min(1).max(65535).optional(), timeoutMs: z.number().int().min(100).max(3e4).optional() }),
    // mssql_exists
    z.object({ mode: z.literal("mssql_exists"), connStr: z.string().max(500), query: z.string().max(1e3) })
  ]).optional(),
  // label
  text: z.string().max(2e3).optional(),
  textStyle: z.enum(["h1", "h2", "h3", "body", "caption"]).optional(),
  align: z.enum(["left", "center", "right"]).optional(),
  divider: z.boolean().optional(),
  // url
  displayMode: z.enum(["input", "link"]).optional(),
  href: z.string().max(500).optional(),
  linkText: z.string().max(200).optional(),
  target: z.enum(["_self", "_blank"]).optional(),
  // image
  src: z.string().max(500).optional(),
  imgWidth: z.string().max(20).optional(),
  imgHeight: z.string().max(20).optional(),
  objectFit: z.enum(["contain", "cover", "fill", "none"]).optional(),
  // form_link
  targetFormId: z.number().int().optional(),
  btnStyle: z.enum(["button", "link"]).optional(),
  // form_button（画面表示ボタン）: モーダル/モーダレス起動
  openMode: z.enum(["modal", "modeless"]).optional(),
  // video
  videoUrl: z.string().max(500).optional(),
  aspectRatio: z.enum(["16:9", "4:3", "1:1", "9:16"]).optional(),
  showControls: z.boolean().optional(),
  autoplay: z.boolean().optional(),
  muted: z.boolean().optional(),
  // listbox / choice shared
  multiple: z.boolean().optional(),
  listSize: z.number().int().min(1).max(20).optional(),
  // datagrid (matrix用にstring[]も許容)
  columns: z.array(z.union([gridColumnSchema, z.string()])).optional(),
  maxRows: z.number().int().min(1).optional(),
  minRows: z.number().int().min(0).optional(),
  addRowLabel: z.string().max(50).optional(),
  enableSort: z.boolean().optional(),
  enableFilter: z.boolean().optional(),
  dbSource: z.object({
    table: z.string().max(100),
    whereColumn: z.string().max(100).optional(),
    whereValue: z.string().max(200).optional(),
    orderBy: z.string().max(100).optional(),
    orderDir: z.enum(["asc", "desc"]).optional(),
    limit: z.number().int().min(1).max(1e4).optional()
  }).optional(),
  // datagrid: 他フォームの登録データ参照
  formSource: z.object({
    formId: z.number().int().positive(),
    orderDir: z.enum(["asc", "desc"]).optional(),
    includeMeta: z.boolean().optional(),
    fetchLimit: z.number().int().min(1).max(5e3).optional(),
    filters: z.array(z.object({
      targetField: z.string().max(100),
      op: z.enum(["eq", "ne", "contains", "gte", "lte", "between"]),
      sourceField: z.string().max(100),
      sourceField2: z.string().max(100).optional(),
      valueType: z.enum(["text", "number", "date"]).optional(),
      whenEmpty: z.enum(["skip", "apply"]).optional()
    })).max(10).optional(),
    enableStatus: z.boolean().optional(),
    defaultStatusFilter: z.enum(["all", "undone", "done"]).optional()
  }).optional(),
  // tree
  treeItems: z.array(z.any()).optional(),
  expandAll: z.boolean().optional(),
  // file_search
  searchItems: z.array(searchItemSchema).optional(),
  fillFields: z.array(fillFieldSchema).optional(),
  minSearchChars: z.number().int().min(0).optional(),
  // url_button / mail_button 共通
  btnText: z.string().max(100).optional(),
  btnColor: z.string().max(30).optional(),
  btnVariant: z.enum(["filled", "outline", "ghost"]).optional(),
  // url_button
  // (href, target 共用)
  // mail_button
  mailto: z.string().max(200).optional(),
  subject: z.string().max(200).optional(),
  body: z.string().max(2e3).optional(),
  // help_button
  dialogTitle: z.string().max(100).optional(),
  helpText: z.string().max(2e3).optional(),
  // tab
  tabs: z.array(z.object({ label: z.string().max(50), formId: z.number().int().optional(), icon: z.string().max(10).optional() })).optional(),
  defaultTab: z.number().int().min(0).optional(),
  // map
  mapMode: z.enum(["coordinate", "address"]).optional(),
  defaultLat: z.number().optional(),
  defaultLng: z.number().optional(),
  defaultZoom: z.number().int().min(1).max(19).optional(),
  outputFormat: z.enum(["latlng", "address", "both"]).optional(),
  // weather
  locationMode: z.enum(["fixed", "field"]).optional(),
  city: z.string().max(100).optional(),
  fixedLat: z.number().optional(),
  fixedLng: z.number().optional(),
  locationField: z.string().max(100).optional(),
  unit: z.enum(["metric", "imperial"]).optional(),
  showDetails: z.boolean().optional(),
  // voice
  voiceMode: z.enum(["input", "trigger"]).optional(),
  targetField: z.string().max(100).optional(),
  language: z.string().max(20).optional(),
  triggerConditions: z.array(z.object({
    field: z.string().max(100),
    op: z.enum(["eq", "neq", "contains", "gt", "lt"]),
    value: z.string().max(500),
    action: z.enum(["speak", "record"]),
    speakText: z.string().max(500).optional(),
    recordTarget: z.string().max(100).optional()
  })).optional(),
  // displayFormat (文字列で保存された旧データも許容)
  displayFormat: z.union([
    z.object({
      type: z.enum(["none", "date_ymd", "date_ymdhm", "currency_jpy", "currency_usd", "number_comma", "decimal", "percent"]).optional(),
      decimalPlaces: z.number().int().min(0).max(10).optional(),
      prefix: z.string().max(20).optional(),
      suffix: z.string().max(20).optional()
    }),
    z.string()
  ]).optional(),
  // roleVisibility
  roleVisibility: z.object({
    visibleRoles: z.array(z.string()).optional(),
    editableRoles: z.array(z.string()).optional(),
    hiddenBehavior: z.enum(["hide", "readonly"]).optional()
  }).optional()
});
const dataSourceSchema = z.object({
  queryId: z.number().int().positive(),
  params: z.record(z.string()).optional(),
  valueField: z.string().max(100),
  labelField: z.string().max(100).optional(),
  mode: z.enum(["options", "value"]),
  refreshMode: z.enum(["once", "timer"]).optional()
}).optional();
const formFieldSchema = baseFieldSchema.extend({
  default: z.unknown().optional(),
  options: z.array(z.string().min(1)).optional(),
  validation: z.object({
    minLength: z.number().int().min(0).optional(),
    maxLength: z.number().int().min(1).optional(),
    pattern: z.string().optional(),
    min: z.union([z.number(), z.string()]).optional(),
    max: z.union([z.number(), z.string()]).optional()
  }).optional(),
  // SQLデータソース
  dataSource: dataSourceSchema,
  // 型スキーマ外のフィールド固有プロパティを保持する追加定義
  autoToday: z.boolean().optional(),
  resultMapRef: z.string().max(100).optional(),
  charSets: z.array(z.string()).optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().optional(),
  showValue: z.boolean().optional(),
  format: z.string().max(20).optional(),
  labelColor: z.string().max(30).optional(),
  labelBold: z.boolean().optional(),
  labelItalic: z.boolean().optional(),
  inputColor: z.string().max(30).optional(),
  inputBold: z.boolean().optional(),
  inputItalic: z.boolean().optional(),
  inputBgColor: z.string().max(30).optional(),
  labelBgColor: z.string().max(30).optional(),
  fieldBorder: z.string().max(50).optional(),
  // ── text / date / choice / email 系 ────────────────────────
  furiganaTarget: z.string().max(50).optional(),
  barcodeType: z.enum([
    "qr",
    "ean13",
    "ean8",
    "upca",
    "upce",
    "code39",
    "code128",
    "itf",
    "nw7",
    "pdf417",
    "gs1databar",
    "gs1-128",
    "datamatrix"
  ]).optional(),
  barcodeSource: z.string().max(50).optional(),
  autofillAddress: z.object({
    pref: z.string().max(50).optional(),
    city: z.string().max(50).optional(),
    street: z.string().max(50).optional()
  }).optional(),
  passwordStrength: z.boolean().optional(),
  myNumberCheck: z.boolean().optional(),
  minAge: z.number().int().min(0).optional(),
  displayAs: z.enum(["checkbox", "toggle"]).optional(),
  cascadeOptions: z.object({
    parentField: z.string().max(50),
    map: z.record(z.array(z.string().max(200)))
  }).optional(),
  allowedDomains: z.array(z.string().max(100)).optional(),
  // ── 差し込み / ラベル ──────────────────────────────────────
  fieldName: z.string().max(50).optional(),
  sourceKey: z.string().max(100).optional(),
  textColor: z.string().max(30).optional(),
  bold: z.boolean().optional(),
  italic: z.boolean().optional(),
  fieldRef: z.string().max(50).optional(),
  exprLabel: z.string().max(200).optional(),
  // ── グラフ ─────────────────────────────────────────────────
  chartType: z.enum(["bar", "line", "pie", "donut"]).optional(),
  chartTitle: z.string().max(200).optional(),
  dataMode: z.enum(["inline", "fields"]).optional(),
  chartLabels: z.array(z.string().max(100)).optional(),
  chartValues: z.array(z.number()).optional(),
  chartColors: z.array(z.string().max(30)).optional(),
  valueFields: z.array(z.string().max(50)).optional(),
  labelFields: z.array(z.string().max(50)).optional(),
  showValues: z.boolean().optional(),
  height: z.number().min(0).optional(),
  // ── カウントダウン ─────────────────────────────────────────
  countMode: z.enum(["countdown", "countup"]).optional(),
  targetMode: z.enum(["fixed", "field"]).optional(),
  targetDatetime: z.string().max(40).optional(),
  showDays: z.boolean().optional(),
  showHours: z.boolean().optional(),
  showMinutes: z.boolean().optional(),
  showSeconds: z.boolean().optional(),
  prefixText: z.string().max(100).optional(),
  suffixText: z.string().max(100).optional(),
  expiredText: z.string().max(200).optional(),
  // ── リアクション / 評価 ────────────────────────────────────
  goodLabel: z.string().max(50).optional(),
  badLabel: z.string().max(50).optional(),
  showCount: z.boolean().optional(),
  maxStars: z.number().int().min(1).max(20).optional(),
  showComment: z.boolean().optional(),
  commentPlaceholder: z.string().max(200).optional(),
  commentMaxLength: z.number().int().min(1).optional(),
  starLabels: z.array(z.string().max(50)).optional(),
  // ── ファイル / 画像 ────────────────────────────────────────
  minChars: z.number().int().min(0).optional(),
  accept: z.string().max(200).optional(),
  maxSizeMb: z.number().min(0).optional(),
  dropzone: z.boolean().optional(),
  minWidthPx: z.number().int().min(0).optional(),
  maxWidthPx: z.number().int().min(0).optional(),
  minHeightPx: z.number().int().min(0).optional(),
  maxHeightPx: z.number().int().min(0).optional(),
  previewWidth: z.number().int().min(0).optional(),
  // ── 数式 / 補完 / 住所 ─────────────────────────────────────
  expression: z.string().max(1e3).optional(),
  suggestions: z.array(z.string().max(200)).optional(),
  includeCity: z.boolean().optional(),
  cityField: z.string().max(50).optional(),
  // ── 繰り返しグループ ───────────────────────────────────────
  groupFields: z.array(z.object({
    name: z.string().max(50),
    label: z.string().max(100),
    type: z.enum([
      "text",
      "textarea",
      "number",
      "date",
      "time",
      "email_input",
      "phone",
      "url",
      "prefecture",
      "select",
      "radio",
      "checkbox",
      "evaluation",
      "slider"
    ]),
    options: z.array(z.string().max(200)).optional(),
    required: z.boolean().optional(),
    placeholder: z.string().max(200).optional(),
    min: z.number().optional(),
    max: z.number().optional(),
    step: z.number().optional()
  })).optional(),
  storage: z.enum(["inline", "child_entry"]).optional(),
  layout: z.enum(["stack", "chat"]).optional(),
  buttonMode: z.enum(["add", "save", "set"]).optional(),
  addLabel: z.string().max(50).optional(),
  removeLabel: z.string().max(50).optional(),
  // ── 同意 / 署名 / リッチテキスト ───────────────────────────
  consentText: z.string().max(5e3).optional(),
  policyUrl: z.string().max(500).optional(),
  policyLinkLabel: z.string().max(100).optional(),
  penWidth: z.number().min(0).optional(),
  showPreview: z.boolean().optional(),
  canvasWidth: z.number().int().min(0).optional(),
  canvasHeight: z.number().int().min(0).optional(),
  penColor: z.string().max(30).optional(),
  backgroundColor: z.string().max(30).optional(),
  minHeight: z.number().int().min(0).optional(),
  toolbar: z.enum(["minimal", "standard", "full"]).optional(),
  // ── マトリクス / ランキング / 位置情報 ─────────────────────
  inputType: z.enum(["radio", "checkbox"]).optional(),
  rows: z.array(z.string().max(200)).optional(),
  multiSelect: z.boolean().optional(),
  minFilledRows: z.number().int().min(0).optional(),
  items: z.array(z.string().max(200)).optional(),
  maxRank: z.number().int().min(1).optional(),
  saveMode: z.enum(["latlng", "address", "both"]).optional(),
  accuracy: z.enum(["high", "low"]).optional(),
  showMap: z.boolean().optional(),
  // ── セクション / ページ区切り ──────────────────────────────
  subtitle: z.string().max(200).optional(),
  showDivider: z.boolean().optional(),
  pageTitle: z.string().max(200).optional(),
  prevLabel: z.string().max(50).optional(),
  nextLabel: z.string().max(50).optional(),
  // ── 単位変換 / カードチョイス / スライダー / カメラ ────────
  fromUnit: z.string().max(20).optional(),
  toUnit: z.string().max(20).optional(),
  factor: z.number().optional(),
  decimals: z.number().int().min(0).max(10).optional(),
  optionImages: z.array(z.string().max(500)).optional(),
  optionDescriptions: z.array(z.string().max(500)).optional(),
  cardMinWidth: z.number().int().min(0).optional(),
  defaultMin: z.number().optional(),
  defaultMax: z.number().optional(),
  facingMode: z.enum(["environment", "user"]).optional(),
  // ── 表示ブロック系 ─────────────────────────────────────────
  bodyHtml: z.string().max(2e4).optional(),
  defaultOpen: z.boolean().optional(),
  cardColor: z.string().max(30).optional(),
  qrValue: z.string().max(1e3).optional(),
  qrSize: z.number().int().min(0).optional(),
  html: z.string().max(2e4).optional(),
  headers: z.array(z.string().max(200)).optional(),
  bordered: z.boolean().optional(),
  striped: z.boolean().optional(),
  pdfUrl: z.string().max(500).optional(),
  defaultColor: z.string().max(30).optional(),
  minWeek: z.string().max(20).optional(),
  maxWeek: z.string().max(20).optional(),
  scrolling: z.boolean().optional(),
  formula: z.string().max(2e3).optional(),
  showDate: z.boolean().optional(),
  texts: z.array(z.string().max(500)).optional(),
  speed: z.number().min(0).optional(),
  loop: z.boolean().optional(),
  targetValue: z.number().optional(),
  duration: z.number().min(0).optional()
}).superRefine((field, ctx) => {
  if (["select", "checkbox", "radio"].includes(field.type)) {
    if (!field.options || field.options.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `type="${field.type}" のフィールドには options が必須です`,
        path: ["options"]
      });
    }
  }
});
const timerActionSchema = z.object({
  queryId: z.number().int().positive(),
  targetField: z.string().max(100),
  valueField: z.string().max(100),
  mode: z.enum(["options", "value"])
});
const timerConfigSchema = z.object({
  intervalSec: z.number().int().min(5).max(3600),
  actions: z.array(timerActionSchema)
}).optional();
const formDefinitionSchema = z.object({
  fields: z.array(formFieldSchema).min(1, "項目を1つ以上追加してください"),
  mode: z.enum(["submit", "register", "viewonly", "print"]).optional(),
  submitLabel: z.string().max(50).optional(),
  bgColor: z.string().max(30).optional(),
  controlTheme: z.enum(["default", "floating"]).optional(),
  timer: timerConfigSchema,
  // その他FormDefinitionプロパティ（passthrough的に保持）
  background: z.object({ color: z.string().optional(), gradient: z.string().optional(), imageUrl: z.string().optional() }).optional(),
  webhookUrl: z.string().max(500).optional(),
  confirmBeforeSubmit: z.boolean().optional(),
  confirmMessage: z.string().max(200).optional(),
  showResetButton: z.boolean().optional(),
  resetLabel: z.string().max(50).optional(),
  layout: z.object({
    width: z.enum(["narrow", "normal", "wide", "full", "custom"]).optional(),
    widthPx: z.number().int().min(200).max(3e3).optional(),
    center: z.boolean().optional()
  }).optional(),
  printSettings: z.object({
    paperSize: z.enum(["A3", "A4", "A5", "B4", "B5", "Letter", "Legal"]).optional(),
    orientation: z.enum(["portrait", "landscape"]).optional(),
    margin: z.enum(["normal", "narrow", "wide", "none"]).optional(),
    showPrintButton: z.boolean().optional(),
    printLabel: z.string().max(50).optional(),
    autoPrint: z.boolean().optional(),
    pdfOutput: z.boolean().optional(),
    outputName: z.object({
      type: z.enum(["fixed", "dynamic"]),
      value: z.string().max(200).optional()
    }).optional()
  }).optional(),
  initialQuery: z.object({
    queryId: z.number().int().positive(),
    params: z.record(z.string().max(200)).optional()
  }).optional(),
  // ── セキュリティ・アクセス制御 ──────────────────────────────
  encryptFields: z.array(z.string().max(50)).optional(),
  passwordProtect: z.string().max(200).optional(),
  ipAllowList: z.array(z.string().max(64)).optional(),
  maxSubmissionsPerIp: z.number().int().min(0).optional(),
  maxSubmissionsPerUser: z.number().int().min(0).optional(),
  allowedRoles: z.array(z.string().max(50)).optional(),
  allowedCountries: z.array(z.string().max(10)).optional(),
  isAnonymous: z.boolean().optional(),
  maskedFields: z.array(z.string().max(50)).optional(),
  sessionTimeoutMin: z.number().int().min(0).optional(),
  secretQuestion: z.object({
    question: z.string().max(200),
    answerHash: z.string().max(200)
  }).optional(),
  guestViewEnabled: z.boolean().optional(),
  guestToken: z.string().max(200).optional(),
  // ── 通知・外部連携 ─────────────────────────────────────────
  crmWebhook: z.object({
    url: z.string().max(500),
    fieldMap: z.record(z.string().max(100)).optional()
  }).optional(),
  inventoryWebhook: z.object({
    url: z.string().max(500),
    fieldMap: z.record(z.string().max(100)).optional()
  }).optional(),
  lmsIntegration: z.object({
    url: z.string().max(500),
    platform: z.enum(["moodle", "canvas", "generic"]),
    courseId: z.string().max(100).optional()
  }).optional(),
  zapierWebhookUrl: z.string().max(500).optional(),
  respondentEmail: z.object({
    enabled: z.boolean().optional(),
    from: z.string().max(200).optional(),
    subject: z.string().max(200).optional(),
    bodyTemplate: z.string().max(5e3).optional(),
    emailField: z.string().max(50).optional()
  }).optional(),
  conditionalNotify: z.array(z.object({
    condition: z.object({
      field: z.string().max(50),
      op: z.enum(["eq", "neq", "contains"]),
      value: z.string().max(200)
    }),
    channels: z.array(z.string().max(100)).optional()
  })).optional(),
  smsNotification: z.object({
    enabled: z.boolean().optional(),
    phoneField: z.string().max(50).optional(),
    messageTemplate: z.string().max(1e3).optional(),
    useTwilio: z.boolean().optional()
  }).optional(),
  attachFilesToEmail: z.array(z.object({
    source: z.string().max(50),
    filename: z.string().max(200).optional()
  })).optional(),
  routingRules: z.array(z.object({
    field: z.string().max(50),
    value: z.string().max(200),
    webhookUrl: z.string().max(500),
    label: z.string().max(100).optional()
  })).optional(),
  watchEmails: z.array(z.string().max(200)).optional(),
  // ── 承認・SLA ─────────────────────────────────────────────
  approvalRequired: z.boolean().optional(),
  approvalDeadlineHours: z.number().int().min(0).optional(),
  proxyApprovers: z.array(z.string().max(100)).optional(),
  escalation: z.object({
    thresholdMinutes: z.number().int().min(0),
    notifyEmails: z.array(z.string().max(200)),
    messageTemplate: z.string().max(2e3).optional()
  }).optional(),
  slaMinutes: z.number().int().min(0).optional(),
  slaAlertEmails: z.array(z.string().max(200)).optional(),
  slaTemplate: z.enum(["standard", "urgent", "relaxed"]).optional(),
  allowEditRequest: z.boolean().optional(),
  autoAssign: z.array(z.object({
    field: z.string().max(50),
    value: z.string().max(200),
    assigneeId: z.string().max(100),
    assigneeEmail: z.string().max(200).optional()
  })).optional(),
  reviewRequest: z.object({
    reviewerEmails: z.array(z.string().max(200)),
    message: z.string().max(2e3).optional(),
    requestedAt: z.string().max(40).optional(),
    status: z.enum(["pending", "approved", "rejected"]).optional()
  }).optional(),
  prePublishChecklist: z.array(z.object({
    id: z.string().max(50),
    label: z.string().max(200),
    checked: z.boolean().optional()
  })).optional(),
  // ── 送信後・入力値の正規化 ──────────────────────────────────
  thankYouHtml: z.string().max(2e4).optional(),
  idempotencyMode: z.enum(["none", "key"]).optional(),
  normalizeHalfWidth: z.array(z.string().max(50)).optional(),
  normalizeLowerCase: z.array(z.string().max(50)).optional(),
  personalizedEndings: z.array(z.object({
    field: z.string().max(50),
    value: z.string().max(200),
    message: z.string().max(2e3),
    icon: z.string().max(20).optional(),
    ctaUrl: z.string().max(500).optional(),
    ctaLabel: z.string().max(100).optional()
  })).optional(),
  // ── デザイン・表示 ─────────────────────────────────────────
  logoUrl: z.string().max(500).optional(),
  logoAlign: z.enum(["left", "center", "right"]).optional(),
  primaryColor: z.string().max(30).optional(),
  borderRadius: z.number().min(0).max(100).optional(),
  shadowStyle: z.enum(["none", "sm", "md", "lg"]).optional(),
  customCss: z.string().max(2e4).optional(),
  customFontUrl: z.string().max(500).optional(),
  customFontName: z.string().max(100).optional(),
  gradientBg: z.string().max(200).optional(),
  animatedBg: z.enum(["none", "particles", "waves", "bubbles"]).optional(),
  colorMode: z.enum(["auto", "light", "dark"]).optional(),
  fieldAnimation: z.enum(["none", "fade", "slide", "bounce"]).optional(),
  transitionSpeed: z.enum(["slow", "normal", "fast"]).optional(),
  footerText: z.string().max(5e3).optional(),
  requiredMarkStyle: z.enum(["asterisk", "text", "none"]).optional(),
  showProgressBar: z.boolean().optional(),
  showProgressPercent: z.boolean().optional(),
  showRequiredList: z.boolean().optional(),
  showSkeleton: z.boolean().optional(),
  fabSubmit: z.boolean().optional(),
  // ── 入力体験・モード ───────────────────────────────────────
  enableSwipeNavigation: z.boolean().optional(),
  enableHaptics: z.boolean().optional(),
  enableTTS: z.boolean().optional(),
  fieldContextMenu: z.array(z.object({
    label: z.string().max(100),
    action: z.string().max(100),
    icon: z.string().max(20).optional()
  })).optional(),
  timeLimitSec: z.number().int().min(0).optional(),
  randomizeFields: z.union([z.boolean(), z.object({ count: z.number().int().min(0).optional() })]).optional(),
  fullscreenMode: z.boolean().optional(),
  signageMode: z.boolean().optional(),
  kioskMode: z.boolean().optional(),
  debugMode: z.boolean().optional(),
  autoSaveIntervalSec: z.number().int().min(0).optional(),
  // ── 多言語・地域 ───────────────────────────────────────────
  locale: z.string().max(20).optional(),
  timezone: z.string().max(50).optional(),
  translationEnabled: z.boolean().optional(),
  translationTargetLang: z.string().max(20).optional(),
  // ── 公開・保管 ─────────────────────────────────────────────
  cacheTtlSeconds: z.number().int().min(0).optional(),
  autoArchiveDays: z.number().int().min(0).optional(),
  entryExpiryDays: z.number().int().min(0).optional(),
  formAttachments: z.array(z.object({
    url: z.string().max(500),
    name: z.string().max(200)
  })).optional(),
  publishSchedules: z.array(z.object({
    start: z.string().max(40),
    end: z.string().max(40),
    label: z.string().max(100).optional()
  })).optional(),
  comingSoon: z.boolean().optional(),
  comingSoonWebhook: z.string().max(500).optional(),
  comingSoonMessage: z.string().max(2e3).optional(),
  deprecated: z.boolean().optional(),
  successorFormId: z.number().int().positive().optional(),
  deprecatedMessage: z.string().max(2e3).optional(),
  // ── クイズ・検証グループ ───────────────────────────────────
  quizMode: z.boolean().optional(),
  quizMaxScore: z.number().min(0).optional(),
  quizResultDisplay: z.object({
    showScore: z.boolean().optional(),
    showFeedback: z.boolean().optional(),
    passingScore: z.number().min(0).optional(),
    passMessage: z.string().max(2e3).optional(),
    failMessage: z.string().max(2e3).optional()
  }).optional(),
  validationGroups: z.array(z.object({
    id: z.string().max(50),
    label: z.string().max(100).optional(),
    operator: z.enum(["and", "or"]),
    fields: z.array(z.string().max(50)),
    errorMessage: z.string().max(500).optional()
  })).optional(),
  // ── カレンダー・チーム ─────────────────────────────────────
  calendarSync: z.boolean().optional(),
  calendarTitle: z.string().max(200).optional(),
  calendarEventOnSubmit: z.boolean().optional(),
  calendarEventTitleField: z.string().max(50).optional(),
  calendarEventDateField: z.string().max(50).optional(),
  calendarEventEmail: z.string().max(200).optional(),
  teamQuotaMaxEntries: z.number().int().min(0).optional(),
  teamQuotaWorkspaceId: z.string().max(100).optional(),
  // ── OGP ───────────────────────────────────────────────────
  ogpTitle: z.string().max(200).optional(),
  ogpDescription: z.string().max(500).optional(),
  ogpImage: z.string().max(500).optional()
}).superRefine((def, ctx) => {
  const names = def.fields.map((f) => f.name);
  const duplicates = names.filter((n, i) => names.indexOf(n) !== i);
  if (duplicates.length > 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `フィールド名が重複しています: ${[...new Set(duplicates)].join(", ")}`,
      path: ["fields"]
    });
  }
});
function validateDefinition(raw) {
  return formDefinitionSchema.parse(raw);
}
function lintDefinition(def) {
  const errors = [];
  const names = /* @__PURE__ */ new Set();
  for (const field of def.fields) {
    if (names.has(field.name)) {
      errors.push(`フィールド名が重複しています: "${field.name}"`);
    }
    names.add(field.name);
    const cr = field.condReq;
    if (cr) {
      if ((cr.mode === "field_eq" || !cr.mode) && cr.field) {
        if (!names.has(cr.field) && !def.fields.some((f) => f.name === cr.field)) {
          errors.push(`"${field.label}" の条件付き必須が存在しないフィールド "${cr.field}" を参照しています`);
        }
      }
      if (cr.mode === "field_not_empty" && cr.field) {
        if (!def.fields.some((f) => f.name === cr.field)) {
          errors.push(`"${field.label}" の条件付き必須が存在しないフィールド "${cr.field}" を参照しています`);
        }
      }
    }
    const valPattern = field.validation?.pattern;
    if (valPattern) {
      try {
        new RegExp(valPattern);
      } catch {
        errors.push(`"${field.label}" の正規表現パターンが無効です: ${valPattern}`);
      }
    }
  }
  return errors;
}
async function createForm(params) {
  const { title, description, categoryId, definition, createdBy } = params;
  const validDef = definition.fields.length === 0 ? definition : validateDefinition(definition);
  const [row] = await db.insert(formDefinitions).values({
    title,
    description: description ?? null,
    categoryId: categoryId ?? null,
    definitionJson: validDef,
    status: "draft",
    createdBy
  }).returning({ id: formDefinitions.id });
  return row.id;
}
async function updateForm(id, params) {
  const values = {
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (params.title !== void 0) values.title = params.title;
  if (params.description !== void 0) values.description = params.description;
  if (params.categoryId !== void 0) values.categoryId = params.categoryId;
  if (params.status !== void 0) values.status = params.status;
  if (params.publishStart !== void 0) values.publishStart = params.publishStart;
  if (params.publishEnd !== void 0) values.publishEnd = params.publishEnd;
  if (params.maxEntries !== void 0) values.maxEntries = params.maxEntries;
  if (params.duplicateCheck !== void 0) values.duplicateCheck = params.duplicateCheck;
  if (params.duplicateField !== void 0) values.duplicateField = params.duplicateField;
  if (params.requireLogin !== void 0) values.requireLogin = params.requireLogin;
  if (params.definition !== void 0) {
    values.definitionJson = validateDefinition(params.definition);
  }
  await db.update(formDefinitions).set(values).where(eq(formDefinitions.id, id));
}
async function deleteForm(id) {
  await db.delete(formDefinitions).where(eq(formDefinitions.id, id));
}
async function duplicateForm(id, createdBy) {
  const src = await getForm(id);
  if (!src) throw new Error("複製元フォームが見つかりません");
  const [row] = await db.insert(formDefinitions).values({
    title: `${src.title} (コピー)`,
    description: src.description,
    categoryId: src.categoryId,
    definitionJson: src.definitionJson,
    status: "draft",
    createdBy
  }).returning({ id: formDefinitions.id });
  return row.id;
}
async function listForms() {
  const rows = db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    description: formDefinitions.description,
    status: formDefinitions.status,
    createdAt: formDefinitions.createdAt,
    updatedAt: formDefinitions.updatedAt,
    viewCount: formDefinitions.viewCount,
    categoryName: categories.name,
    categoryColor: categories.color
  }).from(formDefinitions).leftJoin(categories, eq(formDefinitions.categoryId, categories.id)).orderBy(desc(formDefinitions.updatedAt)).all();
  const entryCounts = db.select({ formId: formEntries.formId, cnt: sql`cast(count(*) as integer)` }).from(formEntries).groupBy(formEntries.formId).all();
  const entryMap = new Map(entryCounts.map((r) => [r.formId, r.cnt]));
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    status: r.status,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
    viewCount: r.viewCount ?? 0,
    entryCount: entryMap.get(r.id) ?? 0,
    category: r.categoryName != null ? { name: r.categoryName, color: r.categoryColor } : null
  }));
}
async function getForm(id) {
  const rows = db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    description: formDefinitions.description,
    status: formDefinitions.status,
    categoryId: formDefinitions.categoryId,
    createdBy: formDefinitions.createdBy,
    createdAt: formDefinitions.createdAt,
    updatedAt: formDefinitions.updatedAt,
    definitionJson: formDefinitions.definitionJson,
    requireLogin: formDefinitions.requireLogin,
    categoryName: categories.name,
    categoryColor: categories.color
  }).from(formDefinitions).leftJoin(categories, eq(formDefinitions.categoryId, categories.id)).where(eq(formDefinitions.id, id)).limit(1).all();
  if (rows.length === 0) return null;
  const r = rows[0];
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    status: r.status,
    categoryId: r.categoryId,
    createdBy: r.createdBy,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
    definitionJson: r.definitionJson,
    requireLogin: r.requireLogin ?? true,
    category: r.categoryName != null ? { name: r.categoryName, color: r.categoryColor } : null
  };
}
async function getPublishedForm(id) {
  const rows = db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    description: formDefinitions.description,
    categoryId: formDefinitions.categoryId,
    categoryName: categories.name,
    categoryColor: categories.color,
    definitionJson: formDefinitions.definitionJson,
    publishStart: formDefinitions.publishStart,
    publishEnd: formDefinitions.publishEnd,
    maxEntries: formDefinitions.maxEntries,
    duplicateCheck: formDefinitions.duplicateCheck,
    duplicateField: formDefinitions.duplicateField,
    requireLogin: formDefinitions.requireLogin
  }).from(formDefinitions).leftJoin(categories, eq(formDefinitions.categoryId, categories.id)).where(and(eq(formDefinitions.id, id), eq(formDefinitions.status, "published"))).limit(1).all();
  if (rows.length === 0) return null;
  const row = rows[0];
  const now = /* @__PURE__ */ new Date();
  if (row.publishStart && new Date(row.publishStart) > now) return null;
  if (row.publishEnd && new Date(row.publishEnd) < now) return null;
  const def = row.definitionJson;
  const schedules = def?.publishSchedules;
  if (schedules?.length && row.publishStart == null && row.publishEnd == null) {
    const inAny = schedules.some(
      (s) => (!s.start || new Date(s.start) <= now) && (!s.end || new Date(s.end) > now)
    );
    if (!inAny) return null;
  }
  if (row.maxEntries != null && row.maxEntries > 0) {
    const [{ cnt }] = db.select({ cnt: sql`cast(count(*) as integer)` }).from(formEntries).where(eq(formEntries.formId, id)).all();
    if (cnt >= row.maxEntries) return { ...row, limitReached: true };
  }
  return row;
}
function getFormGraph() {
  const rows = db.select({
    id: formDefinitions.id,
    title: formDefinitions.title,
    status: formDefinitions.status,
    definitionJson: formDefinitions.definitionJson,
    categoryName: categories.name,
    categoryColor: categories.color
  }).from(formDefinitions).leftJoin(categories, eq(formDefinitions.categoryId, categories.id)).all();
  const nodes = [];
  const edges = [];
  for (const row of rows) {
    const def = row.definitionJson;
    nodes.push({
      id: row.id,
      title: row.title,
      status: row.status,
      mode: def?.mode ?? "submit",
      categoryName: row.categoryName ?? null,
      categoryColor: row.categoryColor ?? null
    });
    const fields = def?.fields ?? [];
    for (const f of fields) {
      if (f.type === "form_link" && f.targetFormId) {
        edges.push({ from: row.id, to: f.targetFormId, type: "form_link", label: f.label ?? "リンク" });
      }
      if (f.type === "tab" && Array.isArray(f.tabs)) {
        for (const tab of f.tabs) {
          if (tab.formId) {
            edges.push({ from: row.id, to: tab.formId, type: "tab", label: tab.label ?? "タブ" });
          }
        }
      }
    }
  }
  return { nodes, edges };
}

export { deleteForm as a, lintDefinition as b, createForm as c, duplicateForm as d, getForm as e, getPublishedForm as f, getFormGraph as g, listForms as l, updateForm as u, validateDefinition as v };
//# sourceMappingURL=form-DeWeT82d.js.map

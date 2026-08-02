const DISPLAY_ONLY_TYPES = [
  "label",
  "image",
  "video",
  "form_link",
  "form_button",
  "url_button",
  "mail_button",
  "help_button",
  "tab",
  "weather",
  "chart",
  "count",
  "reaction",
  "page_break",
  "formula",
  "section_header",
  "accordion",
  "card_group",
  "qr_display",
  "html_block",
  "static_table",
  "pdf_view"
];
function validateCharSets(value, charSets) {
  for (const cs of charSets) {
    const err = checkCharSet(value, cs);
    if (err) return err;
  }
  return null;
}
function checkCharSet(value, cs) {
  if (!value) return null;
  switch (cs) {
    case "alphanumeric":
      return /^[a-zA-Z0-9]*$/.test(value) ? null : "半角英数字のみ入力できます";
    case "alpha_only":
      return /^[a-zA-Z]*$/.test(value) ? null : "半角英字のみ入力できます";
    case "numeric_only":
      return /^[0-9]*$/.test(value) ? null : "半角数字のみ入力できます";
    case "katakana":
      return /^[ァ-ヶーｦ-ﾟ\s]*$/.test(value) ? null : "全角カタカナのみ入力できます";
    case "hiragana":
      return /^[ぁ-ゞ\s]*$/.test(value) ? null : "ひらがなのみ入力できます";
    case "halfwidth":
      return /^[\x20-\x7E]*$/.test(value) ? null : "半角文字のみ入力できます";
    case "fullwidth":
      return /^[^\x00-\x7E]*$/.test(value) ? null : "全角文字のみ入力できます";
    case "no_control":
      return /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(value) ? null : null;
    case "db_safe":
      if (/[\x00-\x1F\x7F]/.test(value.replace(/[\n\r\t]/g, ""))) {
        return "DB登録不可の制御文字が含まれています";
      }
      return null;
    default:
      return null;
  }
}
function passwordStrengthScore(value) {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return Math.min(4, score);
}
const PASSWORD_STRENGTH_LABELS = ["とても弱い", "弱い", "普通", "強い", "とても強い"];
const GRID_META_ENTRY_ID = "_entryId";
const GRID_META_SUBMITTED_AT = "_submittedAt";
const GRID_STATUS_DONE = "_done";
const GRID_STATUS_UPDATED_AT = "_statusUpdatedAt";
const GRID_STATUS_FILTER_LABELS = {
  all: "すべて",
  undone: "未処理のみ",
  done: "処理済のみ"
};
const DATAGRID_FORM_SOURCE_DEFAULT_LIMIT = 500;
const DATAGRID_FORM_SOURCE_MAX_LIMIT = 5e3;
const REPEATABLE_INNER_TYPES = [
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
];
function repeatableInnerSupport(type) {
  if (REPEATABLE_INNER_TYPES.includes(type)) return { addable: true, reason: "登録できます" };
  if (type === "repeating_group" || type === "datagrid") return { addable: false, reason: "入れ子（繰り返しの中の繰り返し）は不可" };
  if (["page_break", "section_header", "tab", "accordion", "card_group"].includes(type)) return { addable: false, reason: "レイアウト・構造用のため不可" };
  const displayOnly = ["label", "chart", "count", "reaction", "weather", "image", "video", "form_link", "form_button", "url_button", "mail_button", "help_button", "formula", "qr_display", "html_block", "static_table", "pdf_view"];
  if (displayOnly.includes(type)) return { addable: false, reason: "表示専用（値を持たない）ため不可" };
  return { addable: false, reason: "入力系だがv1未対応（順次対応予定）" };
}
const FORM_WIDTH_PRESETS = {
  narrow: 560,
  normal: 720,
  wide: 960
};
function formMaxWidthCss(def) {
  const lay = def.layout;
  if (!lay?.width) return void 0;
  if (lay.width === "full") return "none";
  if (lay.width === "custom") return lay.widthPx ? `${lay.widthPx}px` : void 0;
  return `${FORM_WIDTH_PRESETS[lay.width]}px`;
}
const isChoiceField = (f) => f.type === "select" || f.type === "checkbox" || f.type === "radio";
function isDisplayOnlyField(f) {
  if (DISPLAY_ONLY_TYPES.includes(f.type)) return true;
  if (f.type === "url" && f.displayMode === "link") return true;
  return false;
}
const isSignatureField = (f) => f.type === "signature";
const isRichTextField = (f) => f.type === "rich_text";
const isMatrixField = (f) => f.type === "matrix";
const isRankingField = (f) => f.type === "ranking";
const isGeolocationField = (f) => f.type === "geolocation";
const isUnitConvertField = (f) => f.type === "unit_convert";
const isCardChoiceField = (f) => f.type === "card_radio" || f.type === "card_checkbox";
const isSegmentedField = (f) => f.type === "segmented";
const isInlineDateField = (f) => f.type === "inline_date";
const isRangeSliderField = (f) => f.type === "range_slider";
const isCameraField = (f) => f.type === "camera";
const isCanvasDrawField = (f) => f.type === "canvas_draw";
const isScanField = (f) => f.type === "qr_scan" || f.type === "barcode_scan";
const isAccordionField = (f) => f.type === "accordion";
const isCardGroupField = (f) => f.type === "card_group";
const isQrDisplayField = (f) => f.type === "qr_display";
const isHtmlBlockField = (f) => f.type === "html_block";
const isStaticTableField = (f) => f.type === "static_table";
const isPdfViewField = (f) => f.type === "pdf_view";
const isColorPickerField = (f) => f.type === "color_picker";
const isEmojiPickerField = (f) => f.type === "emoji_picker";
const isWeekPickerField = (f) => f.type === "week_picker";
const isIframeBlockField = (f) => f.type === "iframe_block";
const isLatexBlockField = (f) => f.type === "latex_block";
const isCodeBlockField = (f) => f.type === "code_block";
const isLastModifierField = (f) => f.type === "last_modifier";
const isTypingTextField = (f) => f.type === "typing_text";
const isAnimCounterField = (f) => f.type === "anim_counter";
function sortedFields(def) {
  if (!def || !Array.isArray(def.fields)) return [];
  return [...def.fields].sort((a, b) => {
    const rowA = a.row ?? a.order;
    const rowB = b.row ?? b.order;
    if (rowA !== rowB) return rowA - rowB;
    return (a.col ?? 1) - (b.col ?? 1);
  });
}
function defaultSubmitLabel(mode) {
  if (mode === "register") return "登録";
  return "送信";
}

export { isSegmentedField as A, isInlineDateField as B, isRangeSliderField as C, DATAGRID_FORM_SOURCE_DEFAULT_LIMIT as D, isCameraField as E, isCanvasDrawField as F, GRID_META_ENTRY_ID as G, isScanField as H, isColorPickerField as I, isEmojiPickerField as J, isWeekPickerField as K, isIframeBlockField as L, isLatexBlockField as M, isCodeBlockField as N, isLastModifierField as O, PASSWORD_STRENGTH_LABELS as P, isTypingTextField as Q, isAnimCounterField as R, DATAGRID_FORM_SOURCE_MAX_LIMIT as a, GRID_META_SUBMITTED_AT as b, GRID_STATUS_DONE as c, GRID_STATUS_UPDATED_AT as d, defaultSubmitLabel as e, formMaxWidthCss as f, isAccordionField as g, isCardGroupField as h, isDisplayOnlyField as i, isQrDisplayField as j, isHtmlBlockField as k, isStaticTableField as l, isPdfViewField as m, isChoiceField as n, GRID_STATUS_FILTER_LABELS as o, passwordStrengthScore as p, isSignatureField as q, repeatableInnerSupport as r, sortedFields as s, isRichTextField as t, isMatrixField as u, validateCharSets as v, isRankingField as w, isGeolocationField as x, isUnitConvertField as y, isCardChoiceField as z };
//# sourceMappingURL=form2-bhg5kxdo.js.map

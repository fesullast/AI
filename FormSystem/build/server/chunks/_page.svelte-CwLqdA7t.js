import { au as attr, ay as stringify, av as attr_class, an as escape_html, at as ensure_array_like, az as attr_style, aA as bind_props, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { r as repeatableInnerSupport, f as formMaxWidthCss } from './form2-bhg5kxdo.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

FormBuilder[FILENAME] = "src/lib/components/FormBuilder.svelte";
function FormBuilder($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        definition = { fields: [] },
        forms = [],
        availableRoles = [],
        conversionSets = [],
        sqlQueries = []
      } = $$props;
      const COLS = 24;
      const ROW_H = 22;
      const GAP = 4;
      let canvasW = 0;
      let selectedIndex = null;
      let selectedIndices = /* @__PURE__ */ new Set();
      let showGlobal = false;
      let historyStack = [];
      let historyIndex = -1;
      let drag = null;
      const selectedField = derived(() => null);
      const maxRow = derived(() => definition.fields.length === 0 ? 8 : Math.max(...definition.fields.map((f, i) => (f.row ?? i) + (f.rowSpan ?? 4))) + 8);
      const canvasHeight = derived(() => maxRow() * ROW_H);
      const colW = derived(() => 0);
      const paperWidthRatio = derived(() => {
        const ps = definition.printSettings;
        if (!ps?.paperSize || canvasW === 0) return null;
      });
      const formWidthRatio = derived(() => {
        formMaxWidthCss(definition);
        return null;
      });
      const FIELD_TYPES = [
        {
          type: "text",
          label: "テキスト",
          icon: "T",
          group: "入力",
          desc: "1行の自由入力。氏名・件名など短いテキスト向け。"
        },
        {
          type: "textarea",
          label: "テキストエリア",
          icon: "¶",
          group: "入力",
          desc: "複数行の自由入力。問い合わせ内容・備考など長文向け。"
        },
        {
          type: "number",
          label: "数値",
          icon: "#",
          group: "入力",
          desc: "数値のみ入力。最小/最大値やステップを設定可能。"
        },
        {
          type: "date",
          label: "日付",
          icon: "📅",
          group: "入力",
          desc: "カレンダーから日付を選択。"
        },
        {
          type: "time",
          label: "時刻",
          icon: "🕐",
          group: "入力",
          desc: "時:分の時刻を入力・選択。"
        },
        {
          type: "email_input",
          label: "メールアドレス",
          icon: "✉",
          group: "入力",
          desc: "メール形式を検証する入力欄。"
        },
        {
          type: "phone",
          label: "電話番号",
          icon: "📞",
          group: "入力",
          desc: "電話番号の入力欄。書式補助あり。"
        },
        {
          type: "url",
          label: "URL",
          icon: "🔗",
          group: "入力",
          desc: "URL形式を検証する入力欄。"
        },
        {
          type: "slider",
          label: "スライダー",
          icon: "⟺",
          group: "入力",
          desc: "つまみを動かして数値を選ぶ。満足度など向け。"
        },
        {
          type: "spinner",
          label: "スピナー",
          icon: "⊕",
          group: "入力",
          desc: "＋/−ボタンで数値を増減する入力。数量指定向け。"
        },
        {
          type: "select",
          label: "セレクト",
          icon: "▼",
          group: "選択",
          desc: "ドロップダウンから1つ選択。選択肢が多い場合向け。"
        },
        {
          type: "radio",
          label: "ラジオ",
          icon: "◉",
          group: "選択",
          desc: "複数の選択肢から1つだけ選ぶ。"
        },
        {
          type: "checkbox",
          label: "チェック/トグル",
          icon: "☑",
          group: "選択",
          desc: "複数選択、または ON/OFF の切り替え。"
        },
        {
          type: "listbox",
          label: "リストボックス",
          icon: "≡",
          group: "選択",
          desc: "一覧表示から選択。複数選択にも対応。"
        },
        {
          type: "datagrid",
          label: "データグリッド",
          icon: "⊞",
          group: "高度",
          desc: "表形式で複数行のデータを入力。DB連携も可能。"
        },
        {
          type: "tree",
          label: "ツリー",
          icon: "🌲",
          group: "高度",
          desc: "階層構造から項目を選択。カテゴリ選択向け。"
        },
        {
          type: "file_search",
          label: "ファイル検索",
          icon: "🔍",
          group: "高度",
          desc: "登録済みファイルを検索して選択。"
        },
        {
          type: "map",
          label: "地図",
          icon: "🗺",
          group: "高度",
          desc: "地図をクリックして位置（緯度経度）を入力。"
        },
        {
          type: "voice",
          label: "音声",
          icon: "🎤",
          group: "高度",
          desc: "音声認識でテキストを入力。"
        },
        {
          type: "lookup",
          label: "ルックアップ",
          icon: "🔍",
          group: "入力",
          desc: "外部データを参照して値を自動取得。"
        },
        {
          type: "page_break",
          label: "ページ区切り",
          icon: "📄",
          group: "レイアウト",
          desc: "フォームを複数ページに分割する区切り。"
        },
        {
          type: "section_header",
          label: "セクションヘッダ",
          icon: "▌",
          group: "レイアウト",
          desc: "項目グループの見出し。フォームを区切る。"
        },
        {
          type: "label",
          label: "ラベル",
          icon: "A",
          group: "表示",
          desc: "説明文などの固定テキストを表示（入力不可）。"
        },
        {
          type: "chart",
          label: "グラフ",
          icon: "📊",
          group: "表示",
          desc: "集計結果をグラフで表示。"
        },
        {
          type: "count",
          label: "カウント",
          icon: "⏱",
          group: "表示",
          desc: "カウントダウン/アップなどの数値表示。"
        },
        {
          type: "reaction",
          label: "リアクション",
          icon: "👍",
          group: "表示",
          desc: "👍などのリアクションボタンを表示。"
        },
        {
          type: "evaluation",
          label: "評価",
          icon: "★",
          group: "入力",
          desc: "星などで段階評価を入力。アンケート向け。"
        },
        {
          type: "weather",
          label: "天気",
          icon: "🌤",
          group: "表示",
          desc: "指定地点の天気情報を表示。"
        },
        {
          type: "image",
          label: "画像",
          icon: "🖼",
          group: "表示",
          desc: "画像を表示（入力不可）。"
        },
        {
          type: "video",
          label: "動画/YouTube",
          icon: "▶",
          group: "表示",
          desc: "動画・YouTubeを埋め込み表示。"
        },
        {
          type: "form_link",
          label: "フォームリンク",
          icon: "↗",
          group: "表示",
          desc: "別フォームへのリンクを表示。"
        },
        {
          type: "form_button",
          label: "画面表示ボタン",
          icon: "🪟",
          group: "表示",
          desc: "押下で指定した別フォームをモーダル/モーダレスで起動するボタン。"
        },
        {
          type: "url_button",
          label: "URLボタン",
          icon: "🔘",
          group: "表示",
          desc: "指定URLを開くボタンを表示。"
        },
        {
          type: "mail_button",
          label: "メールボタン",
          icon: "📧",
          group: "表示",
          desc: "メール作成を起動するボタンを表示。"
        },
        {
          type: "help_button",
          label: "ヘルプボタン",
          icon: "❓",
          group: "表示",
          desc: "クリックで補足説明を表示するボタン。"
        },
        {
          type: "tab",
          label: "タブ",
          icon: "📑",
          group: "表示",
          desc: "タブで内容を切り替え表示。"
        },
        {
          type: "file",
          label: "ファイルアップ",
          icon: "📎",
          group: "入力",
          desc: "ファイルを添付。拡張子・サイズ制限を設定可能。"
        },
        {
          type: "image_upload",
          label: "画像アップ",
          icon: "🖼",
          group: "入力",
          desc: "画像ファイルをアップロード（プレビュー付き）。"
        },
        {
          type: "formula",
          label: "数式",
          icon: "∑",
          group: "表示",
          desc: "他項目の値から計算した結果を表示。"
        },
        {
          type: "autocomplete",
          label: "オートコンプリート",
          icon: "🔎",
          group: "入力",
          desc: "入力に応じて候補を補完表示する入力欄。"
        },
        {
          type: "prefecture",
          label: "都道府県",
          icon: "🗾",
          group: "入力",
          desc: "47都道府県から選択。"
        },
        {
          type: "repeating_group",
          label: "繰り返しグループ",
          icon: "🔁",
          group: "高度",
          desc: "複数項目のまとまりをボタンで行追加・削除できる。"
        },
        {
          type: "gdpr_consent",
          label: "GDPR同意",
          icon: "🔏",
          group: "入力",
          desc: "個人情報の取り扱い同意チェックを取得。"
        },
        {
          type: "signature",
          label: "署名",
          icon: "✍",
          group: "入力",
          desc: "手書きサインを入力しPNGで保存。"
        },
        {
          type: "rich_text",
          label: "リッチテキスト",
          icon: "✏",
          group: "入力",
          desc: "太字・箇条書きなど書式付きテキストを入力。"
        },
        {
          type: "matrix",
          label: "マトリクス",
          icon: "⊟",
          group: "選択",
          desc: "行×列の格子で複数項目を一括評価。"
        },
        {
          type: "ranking",
          label: "ランキング",
          icon: "🏆",
          group: "選択",
          desc: "選択肢を並べ替えて順位付け。"
        },
        {
          type: "geolocation",
          label: "位置情報",
          icon: "📍",
          group: "高度",
          desc: "端末のGPSで現在地を取得。"
        },
        {
          type: "unit_convert",
          label: "単位変換",
          icon: "🔄",
          group: "入力",
          desc: "入力値を別単位に自動換算して表示。"
        },
        {
          type: "card_radio",
          label: "カード型ラジオ",
          icon: "🃏",
          group: "選択",
          desc: "カード状の選択肢から1つ選ぶ。"
        },
        {
          type: "card_checkbox",
          label: "カード型チェック",
          icon: "🗂",
          group: "選択",
          desc: "カード状の選択肢から複数選ぶ。"
        },
        {
          type: "segmented",
          label: "セグメント",
          icon: "◧",
          group: "選択",
          desc: "横並びボタンで1つ選ぶ（トグル群）。"
        },
        {
          type: "inline_date",
          label: "インライン日付",
          icon: "🗓",
          group: "入力",
          desc: "カレンダーを常時展開して日付選択。"
        },
        {
          type: "range_slider",
          label: "範囲スライダー",
          icon: "⇿",
          group: "入力",
          desc: "下限〜上限の範囲を2つのつまみで指定。"
        },
        {
          type: "camera",
          label: "カメラ撮影",
          icon: "📷",
          group: "入力",
          desc: "端末カメラで撮影して画像を添付。"
        },
        {
          type: "canvas_draw",
          label: "絵を描く",
          icon: "🖌",
          group: "入力",
          desc: "キャンバスに自由に描画して入力。"
        },
        {
          type: "qr_scan",
          label: "QRスキャン",
          icon: "📲",
          group: "高度",
          desc: "カメラでQRコードを読み取り値を入力。"
        },
        {
          type: "barcode_scan",
          label: "バーコードスキャン",
          icon: "📦",
          group: "高度",
          desc: "バーコードを読み取り在庫番号等を入力。"
        },
        {
          type: "accordion",
          label: "折りたたみパネル",
          icon: "🪗",
          group: "レイアウト",
          desc: "開閉できるパネルで内容をまとめる。"
        },
        {
          type: "card_group",
          label: "カードグループ",
          icon: "🗃",
          group: "レイアウト",
          desc: "複数項目をカード枠でグループ化。"
        },
        {
          type: "qr_display",
          label: "QRコード表示",
          icon: "🔳",
          group: "表示",
          desc: "指定値からQRコードを生成表示。"
        },
        {
          type: "html_block",
          label: "HTML埋め込み",
          icon: "</>",
          group: "表示",
          desc: "任意のHTMLを埋め込み表示。"
        },
        {
          type: "static_table",
          label: "テーブル表示",
          icon: "▦",
          group: "表示",
          desc: "固定の表を表示（入力不可）。"
        },
        {
          type: "pdf_view",
          label: "PDFビューア",
          icon: "📕",
          group: "表示",
          desc: "PDFをフォーム内に表示。"
        }
      ];
      const paletteGroups = derived(() => () => {
        const g = {};
        for (const ft of FIELD_TYPES) {
          if (!g[ft.group]) g[ft.group] = [];
          g[ft.group].push(ft);
        }
        return Object.entries(g);
      });
      let collapsedGroups = {};
      FIELD_TYPES.map((ft) => ({ ...ft, support: repeatableInnerSupport(ft.type) }));
      function cardStyle(f, i, over) {
        if (colW() === 0) return "display:none";
        const row = f.row ?? i;
        const col = f.col ?? 1;
        const span = f.colSpan ?? COLS;
        const rowSpan = f.rowSpan ?? 4;
        const ox = f.offsetX ?? 0;
        const oy = f.offsetY ?? 0;
        return [
          `top:${row * ROW_H + GAP + oy}px`,
          `left:${(col - 1) * colW() + GAP + ox}px`,
          `width:${span * colW() - GAP * 2}px`,
          `height:${rowSpan * ROW_H - GAP * 2}px`
        ].join(";");
      }
      function typeLabel(type) {
        return FIELD_TYPES.find((t) => t.type === type)?.label ?? type;
      }
      const DISPLAY_TYPES = /* @__PURE__ */ new Set([
        "label",
        "image",
        "video",
        "form_link",
        "form_button",
        "url_button",
        "mail_button",
        "tab",
        "accordion",
        "card_group",
        "qr_display",
        "html_block",
        "static_table",
        "pdf_view"
      ]);
      historyStack = [JSON.parse(JSON.stringify(definition))];
      historyIndex = 0;
      $$renderer2.push(`<div class="builder svelte-1yo4vh5">`);
      push_element($$renderer2, "div", 905, 0);
      $$renderer2.push(`<aside class="palette svelte-1yo4vh5">`);
      push_element($$renderer2, "aside", 907, 2);
      $$renderer2.push(`<button${attr_class("global-btn svelte-1yo4vh5", void 0, { "active": showGlobal })}>`);
      push_element($$renderer2, "button", 909, 4);
      $$renderer2.push(`⚙ フォーム設定</button>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array = ensure_array_like(paletteGroups()());
      for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
        let [groupName, items] = each_array[$$index_1];
        $$renderer2.push(`<button class="palette-group-btn svelte-1yo4vh5">`);
        push_element($$renderer2, "button", 915, 6);
        $$renderer2.push(`<span class="palette-group-arrow svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 917, 8);
        $$renderer2.push(`${escape_html(collapsedGroups[groupName] ? "▶" : "▼")}</span>`);
        pop_element();
        $$renderer2.push(` ${escape_html(groupName)} <span class="palette-group-count svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 919, 8);
        $$renderer2.push(`${escape_html(items.length)}</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` `);
        if (!collapsedGroups[groupName]) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(items);
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let ft = each_array_1[$$index];
            $$renderer2.push(`<button class="palette-btn svelte-1yo4vh5"${attr("title", `${ft.label}：${ft.desc}`)}>`);
            push_element($$renderer2, "button", 923, 10);
            $$renderer2.push(`<span class="palette-icon svelte-1yo4vh5">`);
            push_element($$renderer2, "span", 924, 12);
            $$renderer2.push(`${escape_html(ft.icon)}</span>`);
            pop_element();
            $$renderer2.push(`${escape_html(ft.label)}</button>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></aside>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="canvas-wrap svelte-1yo4vh5">`);
      push_element($$renderer2, "div", 1061, 2);
      $$renderer2.push(`<div class="canvas-hint svelte-1yo4vh5">`);
      push_element($$renderer2, "div", 1062, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 1063, 6);
      $$renderer2.push(`⠿ 移動 ／ 右端 ↔ 幅（24列）／ 下端 ↕ 高さ（1行=22px）</span>`);
      pop_element();
      $$renderer2.push(` <div class="canvas-hint-actions svelte-1yo4vh5">`);
      push_element($$renderer2, "div", 1064, 6);
      $$renderer2.push(`<button class="hint-btn svelte-1yo4vh5" title="Ctrl+A">`);
      push_element($$renderer2, "button", 1065, 8);
      $$renderer2.push(`☑ 全選択</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (selectedIndices.size > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="sel-count svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 1067, 10);
        $$renderer2.push(`${escape_html(selectedIndices.size)}個選択中</span>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="↑">`);
        push_element($$renderer2, "button", 1068, 10);
        $$renderer2.push(`↑</button>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="↓">`);
        push_element($$renderer2, "button", 1069, 10);
        $$renderer2.push(`↓</button>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="←">`);
        push_element($$renderer2, "button", 1070, 10);
        $$renderer2.push(`←</button>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="→">`);
        push_element($$renderer2, "button", 1071, 10);
        $$renderer2.push(`→</button>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn hint-btn-danger svelte-1yo4vh5" title="Delete">`);
        push_element($$renderer2, "button", 1072, 10);
        $$renderer2.push(`🗑 削除</button>`);
        pop_element();
        $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5">`);
        push_element($$renderer2, "button", 1073, 10);
        $$renderer2.push(`✕ 選択解除</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button class="hint-btn svelte-1yo4vh5" title="Ctrl+Z"${attr("disabled", historyIndex <= 0, true)}>`);
      push_element($$renderer2, "button", 1075, 8);
      $$renderer2.push(`↩ 元に戻す</button>`);
      pop_element();
      $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="Ctrl+Y"${attr("disabled", historyIndex >= historyStack.length - 1, true)}>`);
      push_element($$renderer2, "button", 1076, 8);
      $$renderer2.push(`↪ やり直し</button>`);
      pop_element();
      $$renderer2.push(` <button class="mobile-preview-btn svelte-1yo4vh5">`);
      push_element($$renderer2, "button", 1077, 8);
      $$renderer2.push(`📱 モバイルプレビュー</button>`);
      pop_element();
      $$renderer2.push(` <button class="hint-btn svelte-1yo4vh5" title="WCAG 2.1 AAアクセシビリティチェック">`);
      push_element($$renderer2, "button", 1078, 8);
      $$renderer2.push(`♿ A11yチェック</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="canvas svelte-1yo4vh5" role="region" aria-label="フォームキャンバス"${attr_style("", {
        height: `${stringify(canvasHeight())}px`,
        "background-color": definition.bgColor ? `${definition.bgColor}18` : void 0
      })}>`);
      push_element($$renderer2, "div", 1081, 4);
      if (definition.fields.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="canvas-empty svelte-1yo4vh5">`);
        push_element($$renderer2, "div", 1089, 8);
        $$renderer2.push(`← 左のパレットから項目を追加してください</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (paperWidthRatio() !== null) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="paper-bound svelte-1yo4vh5"${attr("title", `用紙の印刷可能幅: ${stringify(definition.printSettings?.paperSize)} ${stringify(definition.printSettings?.orientation ?? "portrait")}`)}${attr_style("", {
          width: `${stringify((paperWidthRatio() * 100).toFixed(2))}%`
        })}>`);
        push_element($$renderer2, "div", 1093, 8);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (formWidthRatio() !== null) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="form-width-bound svelte-1yo4vh5"${attr("title", `画面表示時のフォーム幅: ${stringify(formMaxWidthCss(definition))}`)}${attr_style("", {
          width: `${stringify((formWidthRatio() * 100).toFixed(2))}%`
        })}>`);
        push_element($$renderer2, "div", 1098, 8);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_7 = ensure_array_like(definition.fields);
      for (let i = 0, $$length = each_array_7.length; i < $$length; i++) {
        let field = each_array_7[i];
        const isDragging = drag?.index === i;
        const isMultiSel = selectedIndices.has(i);
        $$renderer2.push(`<div${attr_class("field-card svelte-1yo4vh5", void 0, {
          "selected": selectedIndex === i && !isDragging,
          "multi-selected": isMultiSel && !isDragging,
          "dragging": isDragging,
          "display-card": DISPLAY_TYPES.has(field.type)
        })}${attr_style(cardStyle(field, i) + (field.bgColor ? `;border-left:3px solid ${field.bgColor}` : ""))} role="button"${attr("tabindex", 0)}>`);
        push_element($$renderer2, "div", 1109, 8);
        $$renderer2.push(`<div class="card-main svelte-1yo4vh5" role="presentation">`);
        push_element($$renderer2, "div", 1122, 10);
        $$renderer2.push(`<span class="drag-icon svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 1123, 12);
        $$renderer2.push(`⠿</span>`);
        pop_element();
        $$renderer2.push(` <div class="card-info svelte-1yo4vh5">`);
        push_element($$renderer2, "div", 1124, 12);
        $$renderer2.push(`<span class="card-label svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 1125, 14);
        $$renderer2.push(`${escape_html(field.label)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="card-meta svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 1126, 14);
        $$renderer2.push(`${escape_html(typeLabel(field.type))}${escape_html(field.required ? " ✦" : "")}${escape_html(field.condReq ? " ◈" : "")} `);
        if (field.rowSpan && field.rowSpan > 1) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="card-badge svelte-1yo4vh5">`);
          push_element($$renderer2, "span", 1129, 18);
          $$renderer2.push(`×${escape_html(field.rowSpan)}行</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <span class="card-size svelte-1yo4vh5">`);
        push_element($$renderer2, "span", 1133, 12);
        $$renderer2.push(`${escape_html(field.col ?? 1)}/${escape_html(field.colSpan ?? COLS)} `);
        if (field.offsetX || field.offsetY) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="card-offset svelte-1yo4vh5">`);
          push_element($$renderer2, "span", 1136, 16);
          $$renderer2.push(`+${escape_html(field.offsetX ?? 0)},${escape_html(field.offsetY ?? 0)}</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <button class="card-del svelte-1yo4vh5" title="削除" aria-label="削除">`);
        push_element($$renderer2, "button", 1140, 10);
        $$renderer2.push(`✕</button>`);
        pop_element();
        $$renderer2.push(` <div class="resize-handle svelte-1yo4vh5" title="右ドラッグで幅変更" role="separator" aria-orientation="vertical">`);
        push_element($$renderer2, "div", 1143, 10);
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="height-handle svelte-1yo4vh5" title="下ドラッグで高さ変更" role="separator" aria-orientation="horizontal">`);
        push_element($$renderer2, "div", 1144, 10);
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`  <aside class="editor svelte-1yo4vh5" role="complementary">`);
      push_element($$renderer2, "aside", 1153, 2);
      $$renderer2.push(`<div class="editor-toolbar svelte-1yo4vh5">`);
      push_element($$renderer2, "div", 1162, 4);
      $$renderer2.push(`<button class="editor-toolbar-btn svelte-1yo4vh5" title="全セクションを折りたたむ/展開する">`);
      push_element($$renderer2, "button", 1163, 6);
      $$renderer2.push(`${escape_html("◀◀ 全折りたたみ")}</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (selectedField() && selectedIndex !== null) ;
      else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<p class="editor-hint svelte-1yo4vh5">`);
        push_element($$renderer2, "p", 4804, 6);
        $$renderer2.push(`← 項目をクリックして設定<br/>`);
        push_element($$renderer2, "br", 4804, 42);
        pop_element();
        $$renderer2.push(`<br/>`);
        push_element($$renderer2, "br", 4804, 46);
        pop_element();
        $$renderer2.push(`⚙ ボタンでフォーム全体設定</p>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></aside>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { definition });
    },
    FormBuilder
  );
}
FormBuilder.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/(admin)/forms/[id]/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let title = data.form.title;
      let categoryId = data.form.categoryId ?? null;
      let definition = data.form.definitionJson;
      let saving = false;
      let status = data.form.status;
      let publishStart = data.form.publishStart ?? "";
      let publishEnd = data.form.publishEnd ?? "";
      let maxEntries = data.form.maxEntries ?? "";
      let duplicateCheck = data.form.duplicateCheck ?? "none";
      let duplicateField = data.form.duplicateField ?? "";
      let requireLogin = data.form.requireLogin ?? true;
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="page svelte-1skymht">`);
        push_element($$renderer3, "div", 61, 0);
        $$renderer3.push(`<header class="page-header svelte-1skymht">`);
        push_element($$renderer3, "header", 62, 2);
        $$renderer3.push(`<div class="header-left svelte-1skymht">`);
        push_element($$renderer3, "div", 63, 4);
        $$renderer3.push(`<a href="/forms" class="back-link svelte-1skymht">`);
        push_element($$renderer3, "a", 64, 6);
        $$renderer3.push(`← フォーム一覧</a>`);
        pop_element();
        $$renderer3.push(` <h1 class="page-title svelte-1skymht">`);
        push_element($$renderer3, "h1", 65, 6);
        $$renderer3.push(`フォームビルダー</h1>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="header-actions svelte-1skymht">`);
        push_element($$renderer3, "div", 67, 4);
        $$renderer3.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="btn btn-ghost svelte-1skymht">`);
        push_element($$renderer3, "a", 69, 6);
        $$renderer3.push(`📊 アナリティクス</a>`);
        pop_element();
        $$renderer3.push(` <a${attr("href", `/forms/${stringify(data.form.id)}/embed`)} class="btn btn-ghost svelte-1skymht">`);
        push_element($$renderer3, "a", 72, 6);
        $$renderer3.push(`🔗 埋め込み</a>`);
        pop_element();
        $$renderer3.push(` <a${attr("href", `/notifications?formId=${stringify(data.form.id)}`)} class="btn btn-ghost svelte-1skymht">`);
        push_element($$renderer3, "a", 75, 6);
        $$renderer3.push(`🔔 通知設定</a>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="btn btn-ghost svelte-1skymht" title="フォーム定義をJSONでダウンロード">`);
        push_element($$renderer3, "button", 78, 6);
        $$renderer3.push(`⬇ エクスポート</button>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="btn btn-ghost svelte-1skymht" title="JSONファイルからフォーム定義をインポート">`);
        push_element($$renderer3, "button", 79, 6);
        $$renderer3.push(`⬆ インポート</button>`);
        pop_element();
        $$renderer3.push(` <form method="POST" action="?/saveAndPreview">`);
        push_element($$renderer3, "form", 82, 6);
        $$renderer3.push(`<input type="hidden" name="title"${attr("value", title)}/>`);
        push_element($$renderer3, "input", 86, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="categoryId"${attr("value", categoryId ?? "")}/>`);
        push_element($$renderer3, "input", 87, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="definition"${attr("value", JSON.stringify(definition))}/>`);
        push_element($$renderer3, "input", 88, 8);
        pop_element();
        $$renderer3.push(` <button type="submit" class="btn btn-ghost svelte-1skymht"${attr("disabled", saving, true)}>`);
        push_element($$renderer3, "button", 89, 8);
        $$renderer3.push(`プレビュー</button>`);
        pop_element();
        $$renderer3.push(`</form>`);
        pop_element();
        $$renderer3.push(` <form method="POST" action="?/saveAndPrint">`);
        push_element($$renderer3, "form", 93, 6);
        $$renderer3.push(`<input type="hidden" name="title"${attr("value", title)}/>`);
        push_element($$renderer3, "input", 97, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="categoryId"${attr("value", categoryId ?? "")}/>`);
        push_element($$renderer3, "input", 98, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="definition"${attr("value", JSON.stringify(definition))}/>`);
        push_element($$renderer3, "input", 99, 8);
        pop_element();
        $$renderer3.push(` <button type="submit" class="btn btn-ghost svelte-1skymht"${attr("disabled", saving, true)}>`);
        push_element($$renderer3, "button", 100, 8);
        $$renderer3.push(`🖨 印刷</button>`);
        pop_element();
        $$renderer3.push(`</form>`);
        pop_element();
        $$renderer3.push(` <form method="POST" action="?/publish">`);
        push_element($$renderer3, "form", 104, 6);
        $$renderer3.push(`<input type="hidden" name="status"${attr("value", status)}/>`);
        push_element($$renderer3, "input", 108, 8);
        pop_element();
        $$renderer3.push(` <button type="submit"${attr_class("btn svelte-1skymht", void 0, {
          "btn-success": status === "draft",
          "btn-warning": status === "published"
        })}>`);
        push_element($$renderer3, "button", 109, 8);
        $$renderer3.push(`${escape_html(status === "published" ? "公開中 → 下書き" : "公開する")}</button>`);
        pop_element();
        $$renderer3.push(`</form>`);
        pop_element();
        $$renderer3.push(` <form method="POST" action="?/save">`);
        push_element($$renderer3, "form", 115, 6);
        $$renderer3.push(`<input type="hidden" name="title"${attr("value", title)}/>`);
        push_element($$renderer3, "input", 119, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="categoryId"${attr("value", categoryId ?? "")}/>`);
        push_element($$renderer3, "input", 120, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="definition"${attr("value", JSON.stringify(definition))}/>`);
        push_element($$renderer3, "input", 121, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="publishStart"${attr("value", publishStart)}/>`);
        push_element($$renderer3, "input", 122, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="publishEnd"${attr("value", publishEnd)}/>`);
        push_element($$renderer3, "input", 123, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="maxEntries"${attr("value", maxEntries)}/>`);
        push_element($$renderer3, "input", 124, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="duplicateCheck"${attr("value", duplicateCheck)}/>`);
        push_element($$renderer3, "input", 125, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="duplicateField"${attr("value", duplicateField)}/>`);
        push_element($$renderer3, "input", 126, 8);
        pop_element();
        $$renderer3.push(` <input type="hidden" name="requireLogin"${attr("value", requireLogin ? "true" : "false")}/>`);
        push_element($$renderer3, "input", 127, 8);
        pop_element();
        $$renderer3.push(` <button type="submit" class="btn btn-primary svelte-1skymht"${attr("disabled", saving, true)}>`);
        push_element($$renderer3, "button", 128, 8);
        $$renderer3.push(`${escape_html("保存")}</button>`);
        pop_element();
        $$renderer3.push(`</form>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</header>`);
        pop_element();
        $$renderer3.push(` `);
        if (form?.error) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="alert alert-error svelte-1skymht">`);
          push_element($$renderer3, "div", 136, 4);
          $$renderer3.push(`${escape_html(form.error)}</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (form?.success) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="alert alert-success svelte-1skymht">`);
          push_element($$renderer3, "div", 139, 4);
          $$renderer3.push(`保存しました `);
          if (form.warnings?.length) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<ul class="warn-list svelte-1skymht">`);
            push_element($$renderer3, "ul", 142, 8);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(form.warnings);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let w = each_array[$$index];
              $$renderer3.push(`<li class="svelte-1skymht">`);
              push_element($$renderer3, "li", 143, 45);
              $$renderer3.push(`⚠ ${escape_html(w)}</li>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></ul>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div class="meta-bar svelte-1skymht">`);
        push_element($$renderer3, "div", 150, 2);
        $$renderer3.push(`<label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 151, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 152, 6);
        $$renderer3.push(`フォーム名</span>`);
        pop_element();
        $$renderer3.push(` <input type="text"${attr("value", title)} placeholder="フォーム名を入力" class="svelte-1skymht"/>`);
        push_element($$renderer3, "input", 153, 6);
        pop_element();
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 155, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 156, 6);
        $$renderer3.push(`カテゴリ</span>`);
        pop_element();
        $$renderer3.push(` `);
        $$renderer3.select(
          { value: categoryId, class: "" },
          ($$renderer4) => {
            $$renderer4.option({ value: null }, ($$renderer5) => {
              push_element($$renderer5, "option", 158, 8);
              $$renderer5.push(`なし`);
              pop_element();
            });
            $$renderer4.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(data.categories);
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let cat = each_array_1[$$index_1];
              $$renderer4.option({ value: cat.id }, ($$renderer5) => {
                push_element($$renderer5, "option", 160, 10);
                $$renderer5.push(`${escape_html(cat.name)}`);
                pop_element();
              });
            }
            $$renderer4.push(`<!--]-->`);
          },
          "svelte-1skymht"
        );
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 164, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 165, 6);
        $$renderer3.push(`公開開始</span>`);
        pop_element();
        $$renderer3.push(` <input type="datetime-local"${attr("value", publishStart)} class="svelte-1skymht"/>`);
        push_element($$renderer3, "input", 166, 6);
        pop_element();
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 168, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 169, 6);
        $$renderer3.push(`公開終了</span>`);
        pop_element();
        $$renderer3.push(` <input type="datetime-local"${attr("value", publishEnd)} class="svelte-1skymht"/>`);
        push_element($$renderer3, "input", 170, 6);
        pop_element();
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 172, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 173, 6);
        $$renderer3.push(`回答上限</span>`);
        pop_element();
        $$renderer3.push(` <input type="number" min="1" placeholder="無制限"${attr("value", maxEntries)} style="width:100px" class="svelte-1skymht"/>`);
        push_element($$renderer3, "input", 174, 6);
        pop_element();
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 176, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 177, 6);
        $$renderer3.push(`重複チェック</span>`);
        pop_element();
        $$renderer3.push(` `);
        $$renderer3.select(
          { value: duplicateCheck, class: "" },
          ($$renderer4) => {
            $$renderer4.option({ value: "none" }, ($$renderer5) => {
              push_element($$renderer5, "option", 179, 8);
              $$renderer5.push(`なし`);
              pop_element();
            });
            $$renderer4.option({ value: "user" }, ($$renderer5) => {
              push_element($$renderer5, "option", 180, 8);
              $$renderer5.push(`同一ユーザー禁止`);
              pop_element();
            });
            $$renderer4.option({ value: "ip" }, ($$renderer5) => {
              push_element($$renderer5, "option", 181, 8);
              $$renderer5.push(`同一IP禁止`);
              pop_element();
            });
            $$renderer4.option({ value: "field" }, ($$renderer5) => {
              push_element($$renderer5, "option", 182, 8);
              $$renderer5.push(`フィールド値で判定`);
              pop_element();
            });
          },
          "svelte-1skymht"
        );
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` `);
        if (duplicateCheck === "field") {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<label class="meta-field svelte-1skymht">`);
          push_element($$renderer3, "label", 186, 6);
          $$renderer3.push(`<span class="svelte-1skymht">`);
          push_element($$renderer3, "span", 187, 8);
          $$renderer3.push(`対象フィールド名</span>`);
          pop_element();
          $$renderer3.push(` <input type="text" placeholder="field_name"${attr("value", duplicateField)} style="width:140px" class="svelte-1skymht"/>`);
          push_element($$renderer3, "input", 188, 8);
          pop_element();
          $$renderer3.push(`</label>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <label class="meta-field svelte-1skymht">`);
        push_element($$renderer3, "label", 191, 4);
        $$renderer3.push(`<span class="svelte-1skymht">`);
        push_element($$renderer3, "span", 192, 6);
        $$renderer3.push(`公開アクセス</span>`);
        pop_element();
        $$renderer3.push(` `);
        $$renderer3.select(
          { value: requireLogin, style: "width:160px", class: "" },
          ($$renderer4) => {
            $$renderer4.option({ value: true }, ($$renderer5) => {
              push_element($$renderer5, "option", 194, 8);
              $$renderer5.push(`ログイン必須`);
              pop_element();
            });
            $$renderer4.option({ value: false }, ($$renderer5) => {
              push_element($$renderer5, "option", 195, 8);
              $$renderer5.push(`ログイン不要（公開）`);
              pop_element();
            });
          },
          "svelte-1skymht"
        );
        $$renderer3.push(`</label>`);
        pop_element();
        $$renderer3.push(` <div${attr_class("status-badge svelte-1skymht", void 0, { "published": status === "published" })}>`);
        push_element($$renderer3, "div", 198, 4);
        $$renderer3.push(`${escape_html(status === "published" ? "公開中" : "下書き")}</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="builder-wrap svelte-1skymht">`);
        push_element($$renderer3, "div", 204, 2);
        FormBuilder($$renderer3, {
          forms: data.otherForms,
          availableRoles: data.availableRoles,
          conversionSets: data.conversionSets,
          sqlQueries: data.sqlQueries,
          get definition() {
            return definition;
          },
          set definition($$value) {
            definition = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-CwLqdA7t.js.map

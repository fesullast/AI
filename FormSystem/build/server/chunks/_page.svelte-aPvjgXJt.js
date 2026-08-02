import { at as ensure_array_like, av as attr_class, an as escape_html, au as attr, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/import/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let step = 1;
      let selectedTable = "";
      let format = "csv";
      let delimiter = ",";
      let hasHeader = true;
      let encoding = "utf-8";
      const selectedTableInfo = derived(() => data.tables.find((t) => t.name === selectedTable) ?? null);
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 88, 0);
      $$renderer2.push(`<a href="/tables" class="back-link">`);
      push_element($$renderer2, "a", 89, 2);
      $$renderer2.push(`← テーブル管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 90, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 91, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 92, 6);
      $$renderer2.push(`📥 ファイルインポート</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 93, 6);
      $$renderer2.push(`CSV・固定長ファイルからテーブルにデータを取り込みます。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="steps svelte-vffwi7">`);
      push_element($$renderer2, "div", 98, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(["ファイル選択", "カラムマッピング", "結果確認"]);
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        let label = each_array[i];
        $$renderer2.push(`<div${attr_class("step svelte-vffwi7", void 0, { "active": step === i + 1, "done": step > i + 1 })}>`);
        push_element($$renderer2, "div", 100, 6);
        $$renderer2.push(`<span class="step-num svelte-vffwi7">`);
        push_element($$renderer2, "span", 101, 8);
        $$renderer2.push(`${escape_html(i + 1)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="step-label svelte-vffwi7">`);
        push_element($$renderer2, "span", 102, 8);
        $$renderer2.push(`${escape_html(label)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (i < 2) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="step-connector svelte-vffwi7">`);
          push_element($$renderer2, "div", 104, 17);
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="card step-card svelte-vffwi7">`);
        push_element($$renderer2, "div", 110, 4);
        $$renderer2.push(`<form method="POST" action="?/parse" enctype="multipart/form-data">`);
        push_element($$renderer2, "form", 111, 6);
        $$renderer2.push(`<div class="section svelte-vffwi7">`);
        push_element($$renderer2, "div", 114, 8);
        $$renderer2.push(`<p class="section-label svelte-vffwi7">`);
        push_element($$renderer2, "p", 115, 10);
        $$renderer2.push(`対象テーブル</p>`);
        pop_element();
        $$renderer2.push(` `);
        $$renderer2.select(
          {
            class: "select full-w",
            name: "tableName",
            value: selectedTable,
            required: true
          },
          ($$renderer3) => {
            $$renderer3.option({ value: "" }, ($$renderer4) => {
              push_element($$renderer4, "option", 117, 12);
              $$renderer4.push(`-- テーブルを選択 --`);
              pop_element();
            });
            $$renderer3.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(data.tables);
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let t = each_array_1[$$index_1];
              $$renderer3.option({ value: t.name }, ($$renderer4) => {
                push_element($$renderer4, "option", 119, 14);
                $$renderer4.push(`${escape_html(t.name)}`);
                pop_element();
              });
            }
            $$renderer3.push(`<!--]-->`);
          },
          "svelte-vffwi7"
        );
        $$renderer2.push(` `);
        if (selectedTableInfo()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="col-chips svelte-vffwi7">`);
          push_element($$renderer2, "div", 123, 12);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(selectedTableInfo().columns);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let c = each_array_2[$$index_2];
            $$renderer2.push(`<span${attr_class("col-chip svelte-vffwi7", void 0, { "pk": c.pk })}>`);
            push_element($$renderer2, "span", 125, 16);
            $$renderer2.push(`${escape_html(c.name)} <small>`);
            push_element($$renderer2, "small", 125, 64);
            $$renderer2.push(`${escape_html(c.type)}</small>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` <div class="section svelte-vffwi7">`);
        push_element($$renderer2, "div", 131, 8);
        $$renderer2.push(`<p class="section-label svelte-vffwi7">`);
        push_element($$renderer2, "p", 132, 10);
        $$renderer2.push(`ファイル形式</p>`);
        pop_element();
        $$renderer2.push(` <div class="radio-row svelte-vffwi7">`);
        push_element($$renderer2, "div", 133, 10);
        $$renderer2.push(`<label class="svelte-vffwi7">`);
        push_element($$renderer2, "label", 134, 12);
        $$renderer2.push(`<input type="radio" name="format"${attr("checked", format === "csv", true)} value="csv"/>`);
        push_element($$renderer2, "input", 134, 19);
        pop_element();
        $$renderer2.push(` CSV・区切りテキスト</label>`);
        pop_element();
        $$renderer2.push(` <label class="svelte-vffwi7">`);
        push_element($$renderer2, "label", 135, 12);
        $$renderer2.push(`<input type="radio" name="format"${attr("checked", format === "fixed", true)} value="fixed"/>`);
        push_element($$renderer2, "input", 135, 19);
        pop_element();
        $$renderer2.push(` 固定長テキスト</label>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="section svelte-vffwi7">`);
          push_element($$renderer2, "div", 140, 10);
          $$renderer2.push(`<p class="section-label svelte-vffwi7">`);
          push_element($$renderer2, "p", 141, 12);
          $$renderer2.push(`CSV 設定</p>`);
          pop_element();
          $$renderer2.push(` <div class="opts-row svelte-vffwi7">`);
          push_element($$renderer2, "div", 142, 12);
          $$renderer2.push(`<label class="flabel short svelte-vffwi7">`);
          push_element($$renderer2, "label", 143, 14);
          $$renderer2.push(`区切り文字 `);
          $$renderer2.select({ class: "select", name: "delimiter", value: delimiter }, ($$renderer3) => {
            $$renderer3.option({ value: "," }, ($$renderer4) => {
              push_element($$renderer4, "option", 145, 18);
              $$renderer4.push(`, （カンマ）`);
              pop_element();
            });
            $$renderer3.option({ value: "tab" }, ($$renderer4) => {
              push_element($$renderer4, "option", 146, 18);
              $$renderer4.push(`タブ`);
              pop_element();
            });
            $$renderer3.option({ value: "|" }, ($$renderer4) => {
              push_element($$renderer4, "option", 147, 18);
              $$renderer4.push(`| （パイプ）`);
              pop_element();
            });
            $$renderer3.option({ value: ";" }, ($$renderer4) => {
              push_element($$renderer4, "option", 148, 18);
              $$renderer4.push(`; （セミコロン）`);
              pop_element();
            });
          });
          $$renderer2.push(`</label>`);
          pop_element();
          $$renderer2.push(` <label class="flabel short svelte-vffwi7">`);
          push_element($$renderer2, "label", 151, 14);
          $$renderer2.push(`文字コード `);
          $$renderer2.select({ class: "select", name: "encoding", value: encoding }, ($$renderer3) => {
            $$renderer3.option({ value: "utf-8" }, ($$renderer4) => {
              push_element($$renderer4, "option", 153, 18);
              $$renderer4.push(`UTF-8`);
              pop_element();
            });
            $$renderer3.option({ value: "shift_jis" }, ($$renderer4) => {
              push_element($$renderer4, "option", 154, 18);
              $$renderer4.push(`Shift-JIS`);
              pop_element();
            });
          });
          $$renderer2.push(`</label>`);
          pop_element();
          $$renderer2.push(` <label class="flabel short svelte-vffwi7">`);
          push_element($$renderer2, "label", 157, 14);
          $$renderer2.push(`ヘッダ行 `);
          $$renderer2.select({ class: "select", name: "hasHeader", value: hasHeader }, ($$renderer3) => {
            $$renderer3.option({ value: true }, ($$renderer4) => {
              push_element($$renderer4, "option", 159, 18);
              $$renderer4.push(`あり（1行目をヘッダとして使用）`);
              pop_element();
            });
            $$renderer3.option({ value: false }, ($$renderer4) => {
              push_element($$renderer4, "option", 160, 18);
              $$renderer4.push(`なし`);
              pop_element();
            });
          });
          $$renderer2.push(`</label>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <div class="section svelte-vffwi7">`);
        push_element($$renderer2, "div", 176, 8);
        $$renderer2.push(`<p class="section-label svelte-vffwi7">`);
        push_element($$renderer2, "p", 177, 10);
        $$renderer2.push(`ファイル</p>`);
        pop_element();
        $$renderer2.push(` <input type="file" accept=".csv,.txt" name="file" class="file-input svelte-vffwi7" required=""/>`);
        push_element($$renderer2, "input", 178, 10);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.parseError) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-error" style="margin-bottom:.75rem">`);
          push_element($$renderer2, "div", 182, 10);
          $$renderer2.push(`${escape_html(form.parseError)}</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div class="form-actions svelte-vffwi7">`);
        push_element($$renderer2, "div", 185, 8);
        $$renderer2.push(`<button type="submit" class="btn btn-primary"${attr("disabled", !selectedTable, true)}>`);
        push_element($$renderer2, "button", 186, 10);
        $$renderer2.push(`次へ →</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-aPvjgXJt.js.map

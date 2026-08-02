import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/cross-tab/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let rowField = data.rowField;
      let colField = data.colField;
      function getCount(row, col) {
        return data.crossTab.find((r) => r.rowVal === row && r.colVal === col)?.count ?? 0;
      }
      function rowTotal(row) {
        return data.crossTab.filter((r) => r.rowVal === row).reduce((s, r) => s + r.count, 0);
      }
      function colTotal(col) {
        return data.crossTab.filter((r) => r.colVal === col).reduce((s, r) => s + r.count, 0);
      }
      const grandTotal = data.crossTab.reduce((s, r) => s + r.count, 0);
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 19, 0);
      $$renderer2.push(`<div class="mb-4">`);
      push_element($$renderer2, "div", 20, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="text-sm text-gray-500 hover:underline">`);
      push_element($$renderer2, "a", 21, 4);
      $$renderer2.push(`← ${escape_html(data.form.title)} 分析</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 23, 2);
      $$renderer2.push(`クロス集計</h1>`);
      pop_element();
      $$renderer2.push(` <form method="GET" class="flex gap-3 mb-6 flex-wrap items-end">`);
      push_element($$renderer2, "form", 25, 2);
      $$renderer2.push(`<div class="form-control">`);
      push_element($$renderer2, "div", 26, 4);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 27, 6);
      $$renderer2.push(`行フィールド</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "row",
          value: rowField,
          class: "select select-bordered select-sm"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 29, 8);
            $$renderer4.push(`選択...`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.choiceFields);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let f = each_array[$$index];
            $$renderer3.option({ value: f.name }, ($$renderer4) => {
              push_element($$renderer4, "option", 31, 10);
              $$renderer4.push(`${escape_html(f.label)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 35, 4);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 36, 6);
      $$renderer2.push(`列フィールド</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "col",
          value: colField,
          class: "select select-bordered select-sm"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 38, 8);
            $$renderer4.push(`選択...`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.choiceFields);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let f = each_array_1[$$index_1];
            $$renderer3.option({ value: f.name }, ($$renderer4) => {
              push_element($$renderer4, "option", 40, 10);
              $$renderer4.push(`${escape_html(f.label)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 44, 4);
      $$renderer2.push(`集計</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.rowVals.length > 0 && data.colVals.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="overflow-x-auto">`);
        push_element($$renderer2, "div", 48, 4);
        $$renderer2.push(`<table class="table table-sm border">`);
        push_element($$renderer2, "table", 49, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 50, 8);
        $$renderer2.push(`<tr class="bg-base-200">`);
        push_element($$renderer2, "tr", 51, 10);
        $$renderer2.push(`<th class="border">`);
        push_element($$renderer2, "th", 52, 12);
        $$renderer2.push(`\\ 列</th>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(data.colVals);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let cv = each_array_2[$$index_2];
          $$renderer2.push(`<th class="border text-center text-sm">`);
          push_element($$renderer2, "th", 54, 14);
          $$renderer2.push(`${escape_html(cv)}</th>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><th class="border text-center font-bold">`);
        push_element($$renderer2, "th", 56, 12);
        $$renderer2.push(`合計</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 59, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(data.rowVals);
        for (let $$index_4 = 0, $$length = each_array_3.length; $$index_4 < $$length; $$index_4++) {
          let rv = each_array_3[$$index_4];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 61, 12);
          $$renderer2.push(`<td class="border font-medium text-sm bg-base-200">`);
          push_element($$renderer2, "td", 62, 14);
          $$renderer2.push(`${escape_html(rv)}</td>`);
          pop_element();
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.colVals);
          for (let $$index_3 = 0, $$length2 = each_array_4.length; $$index_3 < $$length2; $$index_3++) {
            let cv = each_array_4[$$index_3];
            $$renderer2.push(`<td class="border text-center">`);
            push_element($$renderer2, "td", 64, 16);
            $$renderer2.push(`${escape_html(getCount(rv, cv))}</td>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--><td class="border text-center font-bold">`);
          push_element($$renderer2, "td", 66, 14);
          $$renderer2.push(`${escape_html(rowTotal(rv))}</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><tr class="bg-base-200">`);
        push_element($$renderer2, "tr", 69, 10);
        $$renderer2.push(`<td class="border font-bold">`);
        push_element($$renderer2, "td", 70, 12);
        $$renderer2.push(`合計</td>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_5 = ensure_array_like(data.colVals);
        for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
          let cv = each_array_5[$$index_5];
          $$renderer2.push(`<td class="border text-center font-bold">`);
          push_element($$renderer2, "td", 72, 14);
          $$renderer2.push(`${escape_html(colTotal(cv))}</td>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><td class="border text-center font-bold">`);
        push_element($$renderer2, "td", 74, 12);
        $$renderer2.push(`${escape_html(grandTotal)}</td>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else if (data.rowField && data.colField) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="alert">`);
        push_element($$renderer2, "div", 80, 4);
        $$renderer2.push(`データがありません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="alert alert-info">`);
        push_element($$renderer2, "div", 82, 4);
        $$renderer2.push(`行と列のフィールドを選択して集計ボタンを押してください。</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      bind_props($$props, { data });
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DWoLTnSn.js.map

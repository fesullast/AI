import { at as ensure_array_like, an as escape_html, au as attr, ay as stringify, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/compliance/training-cert/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let selectedFormId = data.selectedFormId || "";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 7, 0);
      $$renderer2.push(`<a href="/compliance" class="back-link">`);
      push_element($$renderer2, "a", 8, 2);
      $$renderer2.push(`← 法令対応に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 9, 2);
      $$renderer2.push(`社内研修修了証明フォーム</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 10, 2);
      $$renderer2.push(`クイズモードのフォームで採点済み回答から修了証明を発行できます。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 13, 4);
      $$renderer2.push(`<form method="GET" class="flex gap-3 items-end flex-wrap">`);
      push_element($$renderer2, "form", 14, 6);
      $$renderer2.push(`<div class="form-control flex-1 min-w-[200px]">`);
      push_element($$renderer2, "div", 15, 8);
      $$renderer2.push(`<label class="label label-text text-sm">`);
      push_element($$renderer2, "label", 16, 10);
      $$renderer2.push(`研修フォームを選択</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "formId",
          value: selectedFormId,
          class: "select select-bordered",
          onchange: (e) => e.currentTarget.form?.submit()
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 19, 12);
            $$renderer4.push(`-- フォームを選択 --`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.certForms);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let f = each_array[$$index];
            $$renderer3.option({ value: f.id }, ($$renderer4) => {
              push_element($$renderer4, "option", 21, 14);
              $$renderer4.push(`${escape_html(f.title)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary">`);
      push_element($$renderer2, "button", 25, 8);
      $$renderer2.push(`表示</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.certForms.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="text-gray-400 text-sm mt-2">`);
        push_element($$renderer2, "p", 28, 8);
        $$renderer2.push(`クイズモード（quizMode: true）のフォームがありません。フォームビルダーでクイズモードを有効にしてください。</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.certRecords.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 34, 4);
        $$renderer2.push(`<div class="card-body">`);
        push_element($$renderer2, "div", 35, 6);
        $$renderer2.push(`<div class="flex justify-between items-center mb-3">`);
        push_element($$renderer2, "div", 36, 8);
        $$renderer2.push(`<h2 class="card-title text-base">`);
        push_element($$renderer2, "h2", 37, 10);
        $$renderer2.push(`修了者一覧 (${escape_html(data.certRecords.filter((r) => r.passed).length)}名合格 / ${escape_html(data.certRecords.length)}名)</h2>`);
        pop_element();
        $$renderer2.push(` <button class="btn btn-sm btn-outline">`);
        push_element($$renderer2, "button", 38, 10);
        $$renderer2.push(`印刷</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="overflow-x-auto">`);
        push_element($$renderer2, "div", 40, 8);
        $$renderer2.push(`<table class="table table-sm w-full">`);
        push_element($$renderer2, "table", 41, 10);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 42, 12);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 43, 14);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 43, 18);
        $$renderer2.push(`氏名</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 43, 29);
        $$renderer2.push(`得点</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 43, 40);
        $$renderer2.push(`結果</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 43, 51);
        $$renderer2.push(`回答日</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 43, 63);
        $$renderer2.push(`操作</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 45, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.certRecords);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let rec = each_array_1[$$index_1];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 47, 16);
          $$renderer2.push(`<td class="font-medium">`);
          push_element($$renderer2, "td", 48, 18);
          $$renderer2.push(`${escape_html(rec.name)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 49, 18);
          $$renderer2.push(`${escape_html(rec.score)}点</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 50, 18);
          if (rec.passed) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="badge badge-success">`);
            push_element($$renderer2, "span", 52, 22);
            $$renderer2.push(`合格</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<span class="badge badge-error">`);
            push_element($$renderer2, "span", 54, 22);
            $$renderer2.push(`不合格</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm">`);
          push_element($$renderer2, "td", 57, 18);
          $$renderer2.push(`${escape_html(new Date(rec.submittedAt).toLocaleDateString("ja-JP"))}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 58, 18);
          if (rec.passed) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<a${attr("href", `/forms/${stringify(selectedFormId)}/entries/${stringify(rec.entryId)}/receipt?type=cert`)} class="btn btn-xs btn-outline" target="_blank">`);
            push_element($$renderer2, "a", 60, 22);
            $$renderer2.push(`修了証発行</a>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else if (data.selectedFormId > 0) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="alert">`);
        push_element($$renderer2, "div", 74, 4);
        $$renderer2.push(`このフォームの回答データがありません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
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
//# sourceMappingURL=_page.svelte-CGzLTBbm.js.map

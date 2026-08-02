import { at as ensure_array_like, an as escape_html, au as attr, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/scheduled-exports/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let formId = "";
      let schedule = "";
      let format = "csv";
      let email = "";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 8, 0);
      $$renderer2.push(`<a href="/settings" style="color:var(--primary);text-decoration:none;font-size:0.875rem;">`);
      push_element($$renderer2, "a", 9, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 10, 2);
      $$renderer2.push(`定期エクスポート設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 11, 2);
      $$renderer2.push(`フォーム回答を定期的にメールで送信するスケジュールを設定します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 13, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 14, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 15, 6);
      $$renderer2.push(`新規スケジュール追加</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/create" class="grid grid-cols-2 gap-3">`);
      push_element($$renderer2, "form", 16, 6);
      $$renderer2.push(`<div class="form-control">`);
      push_element($$renderer2, "div", 17, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 18, 10);
      $$renderer2.push(`対象フォーム</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "formId",
          value: formId,
          class: "select select-bordered select-sm",
          required: true
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 20, 12);
            $$renderer4.push(`フォームを選択`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.forms);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let f = each_array[$$index];
            $$renderer3.option({ value: f.id }, ($$renderer4) => {
              push_element($$renderer4, "option", 22, 14);
              $$renderer4.push(`${escape_html(f.title)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 26, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 27, 10);
      $$renderer2.push(`スケジュール (cron形式)</label>`);
      pop_element();
      $$renderer2.push(` <input name="schedule"${attr("value", schedule)} placeholder="0 9 * * 1 (毎週月曜9時)" class="input input-bordered input-sm" required=""/>`);
      push_element($$renderer2, "input", 28, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 31, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 32, 10);
      $$renderer2.push(`フォーマット</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "format",
          value: format,
          class: "select select-bordered select-sm"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "csv" }, ($$renderer4) => {
            push_element($$renderer4, "option", 34, 12);
            $$renderer4.push(`CSV`);
            pop_element();
          });
          $$renderer3.option({ value: "xlsx" }, ($$renderer4) => {
            push_element($$renderer4, "option", 35, 12);
            $$renderer4.push(`Excel`);
            pop_element();
          });
          $$renderer3.option({ value: "json" }, ($$renderer4) => {
            push_element($$renderer4, "option", 36, 12);
            $$renderer4.push(`JSON`);
            pop_element();
          });
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 39, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 40, 10);
      $$renderer2.push(`送信先メール</label>`);
      pop_element();
      $$renderer2.push(` <input name="email"${attr("value", email)} type="email" placeholder="admin@example.com" class="input input-bordered input-sm"/>`);
      push_element($$renderer2, "input", 41, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="col-span-2">`);
      push_element($$renderer2, "div", 44, 8);
      $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 45, 10);
      $$renderer2.push(`追加</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 51, 2);
      $$renderer2.push(`<div class="card-body p-0">`);
      push_element($$renderer2, "div", 52, 4);
      if (data.exports.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="p-4 text-gray-400">`);
        push_element($$renderer2, "p", 54, 8);
        $$renderer2.push(`定期エクスポート設定はありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="table table-sm w-full">`);
        push_element($$renderer2, "table", 56, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 57, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 57, 17);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 57, 21);
        $$renderer2.push(`フォーム</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 57, 34);
        $$renderer2.push(`スケジュール</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 57, 49);
        $$renderer2.push(`形式</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 57, 60);
        $$renderer2.push(`送信先</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 57, 72);
        $$renderer2.push(`</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 58, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.exports);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let exp = each_array_1[$$index_1];
          const form = data.forms.find((f) => f.id === exp.formId);
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 61, 14);
          $$renderer2.push(`<td class="text-sm">`);
          push_element($$renderer2, "td", 62, 16);
          $$renderer2.push(`${escape_html(form?.title ?? `ID:${exp.formId}`)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 63, 16);
          $$renderer2.push(`<code class="text-xs">`);
          push_element($$renderer2, "code", 63, 20);
          $$renderer2.push(`${escape_html(exp.cronExpression)}</code>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="uppercase text-xs">`);
          push_element($$renderer2, "td", 64, 16);
          $$renderer2.push(`${escape_html(exp.format)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm">`);
          push_element($$renderer2, "td", 65, 16);
          $$renderer2.push(`${escape_html(exp.recipientEmails?.join(", ") ?? "-")}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 66, 16);
          $$renderer2.push(`<form method="POST" action="?/delete">`);
          push_element($$renderer2, "form", 67, 18);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", exp.id)}/>`);
          push_element($$renderer2, "input", 68, 20);
          pop_element();
          $$renderer2.push(` <button class="btn btn-xs btn-ghost text-error">`);
          push_element($$renderer2, "button", 69, 20);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-CWDLgFjN.js.map

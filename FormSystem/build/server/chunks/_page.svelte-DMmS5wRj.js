import { au as attr, an as escape_html, at as ensure_array_like, av as attr_class, ay as stringify, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/compliance/gdpr-delete/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let email = "";
      let reason = "";
      const statusLabel = {
        pending: "未処理",
        processing: "処理中",
        completed: "完了",
        rejected: "却下"
      };
      const statusClass = {
        pending: "badge-warning",
        processing: "badge-info",
        completed: "badge-success",
        rejected: "badge-error"
      };
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 15, 0);
      $$renderer2.push(`<a href="/compliance" class="back-link">`);
      push_element($$renderer2, "a", 16, 2);
      $$renderer2.push(`← 法令対応に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 17, 2);
      $$renderer2.push(`データ削除申請管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 18, 2);
      $$renderer2.push(`GDPR「忘れられる権利」への対応。申請を受け付け、個人データを削除します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 21, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 22, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 23, 6);
      $$renderer2.push(`申請を受け付ける</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/create" class="flex gap-3 flex-wrap">`);
      push_element($$renderer2, "form", 24, 6);
      $$renderer2.push(`<input name="email"${attr("value", email)} type="email" placeholder="申請者メールアドレス" class="input input-bordered input-sm flex-1 min-w-[200px]" required=""/>`);
      push_element($$renderer2, "input", 25, 8);
      pop_element();
      $$renderer2.push(` <input name="reason"${attr("value", reason)} placeholder="削除理由（任意）" class="input input-bordered input-sm flex-1 min-w-[200px]"/>`);
      push_element($$renderer2, "input", 27, 8);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 29, 8);
      $$renderer2.push(`申請登録</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 35, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 36, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 37, 6);
      $$renderer2.push(`申請一覧（${escape_html(data.requests.length)}件）</h2>`);
      pop_element();
      $$renderer2.push(` <div class="overflow-x-auto">`);
      push_element($$renderer2, "div", 38, 6);
      $$renderer2.push(`<table class="table table-sm w-full">`);
      push_element($$renderer2, "table", 39, 8);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 40, 10);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 41, 12);
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 16);
      $$renderer2.push(`ID</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 27);
      $$renderer2.push(`メール</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 39);
      $$renderer2.push(`理由</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 50);
      $$renderer2.push(`申請日</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 62);
      $$renderer2.push(`状態</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 41, 73);
      $$renderer2.push(`操作</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 43, 10);
      const each_array = ensure_array_like(data.requests);
      if (each_array.length !== 0) {
        $$renderer2.push("<!--[-->");
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let req = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 45, 14);
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 46, 16);
          $$renderer2.push(`${escape_html(req.id)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 47, 16);
          $$renderer2.push(`${escape_html(req.email)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm text-gray-500">`);
          push_element($$renderer2, "td", 48, 16);
          $$renderer2.push(`${escape_html(req.reason ?? "-")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm">`);
          push_element($$renderer2, "td", 49, 16);
          $$renderer2.push(`${escape_html(new Date(req.requestedAt).toLocaleDateString("ja-JP"))}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 50, 16);
          $$renderer2.push(`<span${attr_class(`badge badge-sm ${stringify(statusClass[req.status] ?? "badge-ghost")}`)}>`);
          push_element($$renderer2, "span", 51, 18);
          $$renderer2.push(`${escape_html(statusLabel[req.status] ?? req.status)}</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 55, 16);
          if (req.status === "pending") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="flex gap-1">`);
            push_element($$renderer2, "div", 57, 20);
            $$renderer2.push(`<form method="POST" action="?/approve">`);
            push_element($$renderer2, "form", 58, 22);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", req.id)}/>`);
            push_element($$renderer2, "input", 59, 24);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-xs btn-error">`);
            push_element($$renderer2, "button", 60, 24);
            $$renderer2.push(`削除実行</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/reject">`);
            push_element($$renderer2, "form", 65, 22);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", req.id)}/>`);
            push_element($$renderer2, "input", 66, 24);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-xs btn-ghost">`);
            push_element($$renderer2, "button", 67, 24);
            $$renderer2.push(`却下</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 74, 14);
        $$renderer2.push(`<td colspan="6" class="text-center text-gray-400 py-4">`);
        push_element($$renderer2, "td", 74, 18);
        $$renderer2.push(`申請はありません</td>`);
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
//# sourceMappingURL=_page.svelte-DMmS5wRj.js.map

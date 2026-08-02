import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, av as attr_class, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/edit-requests/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      const statusLabel = { pending: "未対応", approved: "承認", rejected: "却下" };
      const statusClass = {
        pending: "badge-warning",
        approved: "badge-success",
        rejected: "badge-error"
      };
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 10, 0);
      $$renderer2.push(`<div class="mb-4">`);
      push_element($$renderer2, "div", 11, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="text-sm text-gray-500 hover:underline">`);
      push_element($$renderer2, "a", 12, 4);
      $$renderer2.push(`← ${escape_html(data.form.title)}</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 14, 2);
      $$renderer2.push(`回答編集申請</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 15, 2);
      $$renderer2.push(`回答者からの編集申請を確認・対応します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 17, 2);
      $$renderer2.push(`<div class="card-body p-0">`);
      push_element($$renderer2, "div", 18, 4);
      if (data.requests.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="p-4 text-gray-400">`);
        push_element($$renderer2, "p", 20, 8);
        $$renderer2.push(`編集申請はありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="table table-sm w-full">`);
        push_element($$renderer2, "table", 22, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 23, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 23, 17);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 23, 21);
        $$renderer2.push(`申請日</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 23, 33);
        $$renderer2.push(`回答ID</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 23, 46);
        $$renderer2.push(`理由</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 23, 57);
        $$renderer2.push(`状態</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 23, 68);
        $$renderer2.push(`操作</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 24, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.requests);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let req = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 26, 14);
          $$renderer2.push(`<td class="text-sm">`);
          push_element($$renderer2, "td", 27, 16);
          $$renderer2.push(`${escape_html(new Date(req.requestedAt).toLocaleDateString("ja-JP"))}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 28, 16);
          $$renderer2.push(`<code>`);
          push_element($$renderer2, "code", 28, 20);
          $$renderer2.push(`#${escape_html(req.entryId)}</code>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm text-gray-600">`);
          push_element($$renderer2, "td", 29, 16);
          $$renderer2.push(`${escape_html(req.reason ?? "-")}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 30, 16);
          $$renderer2.push(`<span${attr_class(`badge badge-sm ${stringify(statusClass[req.status] ?? "badge-ghost")}`)}>`);
          push_element($$renderer2, "span", 30, 20);
          $$renderer2.push(`${escape_html(statusLabel[req.status] ?? req.status)}</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 31, 16);
          if (req.status === "pending") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="flex gap-1">`);
            push_element($$renderer2, "div", 33, 20);
            $$renderer2.push(`<form method="POST" action="?/approve">`);
            push_element($$renderer2, "form", 34, 22);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", req.id)}/>`);
            push_element($$renderer2, "input", 35, 24);
            pop_element();
            $$renderer2.push(` <button class="btn btn-xs btn-success">`);
            push_element($$renderer2, "button", 36, 24);
            $$renderer2.push(`承認</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/reject">`);
            push_element($$renderer2, "form", 38, 22);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", req.id)}/>`);
            push_element($$renderer2, "input", 39, 24);
            pop_element();
            $$renderer2.push(` <button class="btn btn-xs btn-ghost">`);
            push_element($$renderer2, "button", 40, 24);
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
//# sourceMappingURL=_page.svelte-C4OYyzpP.js.map

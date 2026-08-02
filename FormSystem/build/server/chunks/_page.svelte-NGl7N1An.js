import { at as ensure_array_like, av as attr_class, an as escape_html, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/users/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-iqty8q">`);
      push_element($$renderer2, "div", 24, 0);
      $$renderer2.push(`<div class="tool-links" style="margin-bottom:1rem;">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<a href="/roles" class="tool-link">`);
      push_element($$renderer2, "a", 26, 4);
      $$renderer2.push(`🛡 ロール管理</a>`);
      pop_element();
      $$renderer2.push(` <a href="/sessions" class="tool-link">`);
      push_element($$renderer2, "a", 27, 4);
      $$renderer2.push(`🔑 セッション管理</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-iqty8q">`);
      push_element($$renderer2, "header", 29, 2);
      $$renderer2.push(`<h1 class="page-title svelte-iqty8q">`);
      push_element($$renderer2, "h1", 30, 4);
      $$renderer2.push(`ユーザー管理</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-iqty8q">`);
      push_element($$renderer2, "button", 31, 4);
      $$renderer2.push(`＋ ユーザー追加</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="table-wrap svelte-iqty8q">`);
      push_element($$renderer2, "div", 111, 2);
      $$renderer2.push(`<table class="table svelte-iqty8q">`);
      push_element($$renderer2, "table", 112, 4);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 113, 6);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 114, 8);
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 115, 10);
      $$renderer2.push(`ユーザーID</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 116, 10);
      $$renderer2.push(`メール</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 117, 10);
      $$renderer2.push(`ロール</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 118, 10);
      $$renderer2.push(`状態</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 119, 10);
      $$renderer2.push(`作成日</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-iqty8q">`);
      push_element($$renderer2, "th", 120, 10);
      $$renderer2.push(`</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 123, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.users);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let user = each_array[$$index];
        $$renderer2.push(`<tr${attr_class("svelte-iqty8q", void 0, { "inactive": !user.isActive })}>`);
        push_element($$renderer2, "tr", 125, 10);
        $$renderer2.push(`<td class="cell-username svelte-iqty8q">`);
        push_element($$renderer2, "td", 126, 12);
        $$renderer2.push(`${escape_html(user.username)}</td>`);
        pop_element();
        $$renderer2.push(`<td class="cell-email svelte-iqty8q">`);
        push_element($$renderer2, "td", 127, 12);
        $$renderer2.push(`${escape_html(user.email ?? "—")}</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-iqty8q">`);
        push_element($$renderer2, "td", 128, 12);
        $$renderer2.push(`<span${attr_class("badge-role svelte-iqty8q", void 0, { "admin": user.role === "admin" })}>`);
        push_element($$renderer2, "span", 129, 14);
        $$renderer2.push(`${escape_html(user.role === "admin" ? "管理者" : "入力者")}</span>`);
        pop_element();
        $$renderer2.push(`</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-iqty8q">`);
        push_element($$renderer2, "td", 133, 12);
        $$renderer2.push(`<span${attr_class("badge-active svelte-iqty8q", void 0, { "active": user.isActive })}>`);
        push_element($$renderer2, "span", 134, 14);
        $$renderer2.push(`${escape_html(user.isActive ? "有効" : "無効")}</span>`);
        pop_element();
        $$renderer2.push(`</td>`);
        pop_element();
        $$renderer2.push(`<td class="cell-date svelte-iqty8q">`);
        push_element($$renderer2, "td", 138, 12);
        $$renderer2.push(`${escape_html(user.createdAt.slice(0, 10))}</td>`);
        pop_element();
        $$renderer2.push(`<td class="cell-actions svelte-iqty8q">`);
        push_element($$renderer2, "td", 139, 12);
        $$renderer2.push(`<button class="btn btn-sm svelte-iqty8q">`);
        push_element($$renderer2, "button", 140, 14);
        $$renderer2.push(`編集</button>`);
        pop_element();
        $$renderer2.push(` `);
        if (user.isActive) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<form method="POST" action="?/deactivate">`);
          push_element($$renderer2, "form", 142, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", user.id)}/>`);
          push_element($$renderer2, "input", 146, 18);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-sm btn-warning svelte-iqty8q">`);
          push_element($$renderer2, "button", 147, 18);
          $$renderer2.push(`無効化</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<form method="POST" action="?/delete">`);
          push_element($$renderer2, "form", 150, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", user.id)}/>`);
          push_element($$renderer2, "input", 154, 18);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-sm btn-danger svelte-iqty8q">`);
          push_element($$renderer2, "button", 155, 18);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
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
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-NGl7N1An.js.map

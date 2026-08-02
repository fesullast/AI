import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/csp-violations/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const totalPages = derived(() => Math.ceil(data.total / data.size));
      $$renderer2.push(`<div class="page svelte-vtasal">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 13, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-vtasal">`);
      push_element($$renderer2, "header", 14, 2);
      $$renderer2.push(`<h1 class="page-title svelte-vtasal">`);
      push_element($$renderer2, "h1", 15, 4);
      $$renderer2.push(`CSP違反レポート</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-vtasal">`);
      push_element($$renderer2, "p", 16, 4);
      $$renderer2.push(`全 ${escape_html(data.total.toLocaleString())} 件</p>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/clear" class="inline-form svelte-vtasal">`);
      push_element($$renderer2, "form", 17, 4);
      $$renderer2.push(`<button class="btn btn-danger svelte-vtasal" type="submit">`);
      push_element($$renderer2, "button", 18, 6);
      $$renderer2.push(`ログを削除</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-vtasal">`);
      push_element($$renderer2, "div", 25, 2);
      if (data.rows.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-vtasal">`);
        push_element($$renderer2, "p", 27, 6);
        $$renderer2.push(`CSP違反ログはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="log-table svelte-vtasal">`);
        push_element($$renderer2, "table", 29, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 30, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 31, 10);
        $$renderer2.push(`<th class="svelte-vtasal">`);
        push_element($$renderer2, "th", 32, 12);
        $$renderer2.push(`ID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-vtasal">`);
        push_element($$renderer2, "th", 33, 12);
        $$renderer2.push(`ブロックURI</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-vtasal">`);
        push_element($$renderer2, "th", 34, 12);
        $$renderer2.push(`違反ディレクティブ</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-vtasal">`);
        push_element($$renderer2, "th", 35, 12);
        $$renderer2.push(`ドキュメントURI</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-vtasal">`);
        push_element($$renderer2, "th", 36, 12);
        $$renderer2.push(`報告日時</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 39, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.rows);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let row = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 41, 12);
          $$renderer2.push(`<td class="svelte-vtasal">`);
          push_element($$renderer2, "td", 42, 14);
          $$renderer2.push(`${escape_html(row.id)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="mono svelte-vtasal">`);
          push_element($$renderer2, "td", 43, 14);
          $$renderer2.push(`${escape_html(row.blockedUri ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="mono svelte-vtasal">`);
          push_element($$renderer2, "td", 44, 14);
          $$renderer2.push(`${escape_html(row.violatedDirective ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="mono svelte-vtasal">`);
          push_element($$renderer2, "td", 45, 14);
          $$renderer2.push(`${escape_html(row.documentUri ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-vtasal">`);
          push_element($$renderer2, "td", 46, 14);
          $$renderer2.push(`${escape_html(row.reportedAt?.slice(0, 16) ?? "—")}</td>`);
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
      $$renderer2.push(` `);
      if (totalPages() > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="pagination svelte-vtasal">`);
        push_element($$renderer2, "div", 55, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(Array.from({ length: totalPages() }, (_, i) => i + 1));
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let p = each_array_1[$$index_1];
          $$renderer2.push(`<a${attr("href", `?page=${stringify(p)}`)}${attr_class("page-btn svelte-vtasal", void 0, { "active": p === data.page })}>`);
          push_element($$renderer2, "a", 57, 8);
          $$renderer2.push(`${escape_html(p)}</a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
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
//# sourceMappingURL=_page.svelte-CKacqM_D.js.map

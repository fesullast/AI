import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/compliance/pp-consent-log/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const totalPages = derived(() => Math.ceil(data.total / data.size));
      $$renderer2.push(`<div class="page svelte-fhh6o6">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<header class="page-header svelte-fhh6o6">`);
      push_element($$renderer2, "header", 13, 2);
      $$renderer2.push(`<h1 class="page-title svelte-fhh6o6">`);
      push_element($$renderer2, "h1", 14, 4);
      $$renderer2.push(`プライバシーポリシー同意ログ</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-fhh6o6">`);
      push_element($$renderer2, "p", 15, 4);
      $$renderer2.push(`全 ${escape_html(data.total.toLocaleString())} 件</p>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-fhh6o6">`);
      push_element($$renderer2, "div", 18, 2);
      if (data.logs.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-fhh6o6">`);
        push_element($$renderer2, "p", 20, 6);
        $$renderer2.push(`同意ログはまだありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="log-table svelte-fhh6o6">`);
        push_element($$renderer2, "table", 22, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 23, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 24, 10);
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 25, 12);
        $$renderer2.push(`ID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 26, 12);
        $$renderer2.push(`ユーザーID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 27, 12);
        $$renderer2.push(`ポリシーバージョン</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 28, 12);
        $$renderer2.push(`同意日時</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 29, 12);
        $$renderer2.push(`IPアドレス</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-fhh6o6">`);
        push_element($$renderer2, "th", 30, 12);
        $$renderer2.push(`ユーザーエージェント</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 33, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.logs);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let log = each_array[$$index];
          $$renderer2.push(`<tr class="svelte-fhh6o6">`);
          push_element($$renderer2, "tr", 35, 12);
          $$renderer2.push(`<td class="col-id svelte-fhh6o6">`);
          push_element($$renderer2, "td", 36, 14);
          $$renderer2.push(`${escape_html(log.id)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-user svelte-fhh6o6">`);
          push_element($$renderer2, "td", 37, 14);
          $$renderer2.push(`${escape_html(log.userId ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-ver svelte-fhh6o6">`);
          push_element($$renderer2, "td", 38, 14);
          $$renderer2.push(`${escape_html(log.policyVersion)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-date svelte-fhh6o6">`);
          push_element($$renderer2, "td", 39, 14);
          $$renderer2.push(`${escape_html(log.agreedAt.slice(0, 16).replace("T", " "))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-ip svelte-fhh6o6">`);
          push_element($$renderer2, "td", 40, 14);
          $$renderer2.push(`${escape_html(log.ipAddress ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-ua svelte-fhh6o6"${attr("title", log.userAgent ?? "")}>`);
          push_element($$renderer2, "td", 41, 14);
          $$renderer2.push(`${escape_html(log.userAgent ? log.userAgent.slice(0, 60) + (log.userAgent.length > 60 ? "…" : "") : "—")}</td>`);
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
        $$renderer2.push(`<div class="pagination svelte-fhh6o6">`);
        push_element($$renderer2, "div", 50, 4);
        if (data.page > 1) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<a${attr("href", `?page=${stringify(data.page - 1)}`)} class="page-btn svelte-fhh6o6">`);
          push_element($$renderer2, "a", 52, 8);
          $$renderer2.push(`← 前へ</a>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="page-info svelte-fhh6o6">`);
        push_element($$renderer2, "span", 54, 6);
        $$renderer2.push(`${escape_html(data.page)} / ${escape_html(totalPages())}</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.page < totalPages()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<a${attr("href", `?page=${stringify(data.page + 1)}`)} class="page-btn svelte-fhh6o6">`);
          push_element($$renderer2, "a", 56, 8);
          $$renderer2.push(`次へ →</a>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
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
//# sourceMappingURL=_page.svelte-CRlJyNc7.js.map

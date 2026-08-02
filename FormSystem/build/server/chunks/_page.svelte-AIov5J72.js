import { an as escape_html, at as ensure_array_like, av as attr_class, aE as clsx, au as attr, ay as stringify, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/audit-logs/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const totalPages = derived(() => Math.ceil(data.total / 50));
      function actionBadgeClass(action) {
        if (action.endsWith(".create")) return "badge badge-green";
        if (action.endsWith(".delete")) return "badge badge-red";
        if (action.endsWith(".update")) return "badge badge-yellow";
        if (action.startsWith("user.login") || action.startsWith("user.logout")) return "badge badge-blue";
        if (action.endsWith(".approve")) return "badge badge-green";
        if (action.endsWith(".reject")) return "badge badge-red";
        if (action.endsWith(".return")) return "badge badge-yellow";
        return "badge badge-gray";
      }
      function formatDetail(detail) {
        if (!detail) return "";
        return Object.entries(detail).map(([k, v]) => `${k}: ${v}`).join(", ");
      }
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 31, 0);
      $$renderer2.push(`<a href="/monitoring" class="back-link">`);
      push_element($$renderer2, "a", 32, 2);
      $$renderer2.push(`← 監視管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 33, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 34, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 35, 6);
      $$renderer2.push(`監査ログ</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 36, 6);
      $$renderer2.push(`管理者操作の全履歴（合計 ${escape_html(data.total)} 件）</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card">`);
      push_element($$renderer2, "div", 40, 2);
      $$renderer2.push(`<div class="table-wrap">`);
      push_element($$renderer2, "div", 41, 4);
      $$renderer2.push(`<table class="data-table">`);
      push_element($$renderer2, "table", 42, 6);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 43, 8);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 44, 10);
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 45, 12);
      $$renderer2.push(`日時</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 46, 12);
      $$renderer2.push(`ユーザー</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 47, 12);
      $$renderer2.push(`操作</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 48, 12);
      $$renderer2.push(`対象種別</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 49, 12);
      $$renderer2.push(`対象ID</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 50, 12);
      $$renderer2.push(`詳細</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 51, 12);
      $$renderer2.push(`IPアドレス</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 54, 8);
      const each_array = ensure_array_like(data.items);
      if (each_array.length !== 0) {
        $$renderer2.push("<!--[-->");
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let row = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 56, 12);
          $$renderer2.push(`<td class="nowrap svelte-1valtrf">`);
          push_element($$renderer2, "td", 57, 14);
          $$renderer2.push(`${escape_html(row.createdAt)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 58, 14);
          $$renderer2.push(`${escape_html(row.username)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 59, 14);
          $$renderer2.push(`<span${attr_class(clsx(actionBadgeClass(row.action)), "svelte-1valtrf")}>`);
          push_element($$renderer2, "span", 59, 18);
          $$renderer2.push(`${escape_html(row.action)}</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 60, 14);
          $$renderer2.push(`${escape_html(row.targetType ?? "")}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 61, 14);
          $$renderer2.push(`${escape_html(row.targetId ?? "")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="detail-cell svelte-1valtrf">`);
          push_element($$renderer2, "td", 62, 14);
          $$renderer2.push(`${escape_html(formatDetail(row.detail))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="nowrap svelte-1valtrf">`);
          push_element($$renderer2, "td", 63, 14);
          $$renderer2.push(`${escape_html(row.ipAddress ?? "")}</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 66, 12);
        $$renderer2.push(`<td colspan="7">`);
        push_element($$renderer2, "td", 67, 14);
        $$renderer2.push(`<div class="empty-state">`);
        push_element($$renderer2, "div", 68, 16);
        $$renderer2.push(`ログがありません</div>`);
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
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (totalPages() > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="pagination svelte-1valtrf">`);
        push_element($$renderer2, "div", 78, 4);
        if (data.page > 1) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<a${attr("href", `?page=${stringify(data.page - 1)}`)} class="btn btn-sm">`);
          push_element($$renderer2, "a", 80, 8);
          $$renderer2.push(`前へ</a>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="page-info svelte-1valtrf">`);
        push_element($$renderer2, "span", 82, 6);
        $$renderer2.push(`${escape_html(data.page)} / ${escape_html(totalPages())} ページ</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.page < totalPages()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<a${attr("href", `?page=${stringify(data.page + 1)}`)} class="btn btn-sm">`);
          push_element($$renderer2, "a", 84, 8);
          $$renderer2.push(`次へ</a>`);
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
//# sourceMappingURL=_page.svelte-AIov5J72.js.map

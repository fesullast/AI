import { at as ensure_array_like, an as escape_html, av as attr_class } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/sessions/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      function formatDate(s) {
        if (!s) return "未ログイン";
        return new Date(s).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" }).slice(0, 16);
      }
      const SESSION_TIMEOUT_H = 8;
      function isOnline(lastLoginAt) {
        if (!lastLoginAt) return false;
        const diff = Date.now() - new Date(lastLoginAt).getTime();
        return diff < SESSION_TIMEOUT_H * 36e5;
      }
      $$renderer2.push(`<div class="page svelte-1crzeun">`);
      push_element($$renderer2, "div", 23, 0);
      $$renderer2.push(`<a href="/users" class="back-link">`);
      push_element($$renderer2, "a", 24, 2);
      $$renderer2.push(`← ユーザー管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-1crzeun">`);
      push_element($$renderer2, "h1", 25, 2);
      $$renderer2.push(`セッション一覧</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-1crzeun">`);
      push_element($$renderer2, "p", 26, 2);
      $$renderer2.push(`各ユーザーの最終ログイン日時を表示します。セッションは <strong>`);
      push_element($$renderer2, "strong", 26, 51);
      $$renderer2.push(`8時間</strong>`);
      pop_element();
      $$renderer2.push(` で自動失効します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-1crzeun">`);
      push_element($$renderer2, "div", 28, 2);
      $$renderer2.push(`<table class="table svelte-1crzeun">`);
      push_element($$renderer2, "table", 29, 4);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 30, 6);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 31, 8);
      $$renderer2.push(`<th class="svelte-1crzeun">`);
      push_element($$renderer2, "th", 32, 10);
      $$renderer2.push(`ユーザー名</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-1crzeun">`);
      push_element($$renderer2, "th", 33, 10);
      $$renderer2.push(`ロール</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-1crzeun">`);
      push_element($$renderer2, "th", 34, 10);
      $$renderer2.push(`状態</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-1crzeun">`);
      push_element($$renderer2, "th", 35, 10);
      $$renderer2.push(`最終ログイン</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-1crzeun">`);
      push_element($$renderer2, "th", 36, 10);
      $$renderer2.push(`アカウント</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 39, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.sessions);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let s = each_array[$$index];
        $$renderer2.push(`<tr class="svelte-1crzeun">`);
        push_element($$renderer2, "tr", 41, 10);
        $$renderer2.push(`<td class="td-name svelte-1crzeun">`);
        push_element($$renderer2, "td", 42, 12);
        $$renderer2.push(`${escape_html(s.username)}</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-1crzeun">`);
        push_element($$renderer2, "td", 43, 12);
        $$renderer2.push(`<span${attr_class("role-badge svelte-1crzeun", void 0, { "admin": s.role === "admin" })}>`);
        push_element($$renderer2, "span", 43, 16);
        $$renderer2.push(`${escape_html(s.role)}</span>`);
        pop_element();
        $$renderer2.push(`</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-1crzeun">`);
        push_element($$renderer2, "td", 44, 12);
        if (isOnline(s.lastLoginAt)) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="status-dot online svelte-1crzeun">`);
          push_element($$renderer2, "span", 46, 16);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` オンライン可能性あり`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<span class="status-dot offline svelte-1crzeun">`);
          push_element($$renderer2, "span", 48, 16);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` オフライン`);
        }
        $$renderer2.push(`<!--]--></td>`);
        pop_element();
        $$renderer2.push(`<td class="td-date svelte-1crzeun">`);
        push_element($$renderer2, "td", 51, 12);
        $$renderer2.push(`${escape_html(formatDate(s.lastLoginAt))}</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-1crzeun">`);
        push_element($$renderer2, "td", 52, 12);
        if (s.isActive) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="active-badge svelte-1crzeun">`);
          push_element($$renderer2, "span", 54, 16);
          $$renderer2.push(`有効</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<span class="inactive-badge svelte-1crzeun">`);
          push_element($$renderer2, "span", 56, 16);
          $$renderer2.push(`無効</span>`);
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
      $$renderer2.push(` <p class="note svelte-1crzeun">`);
      push_element($$renderer2, "p", 65, 2);
      $$renderer2.push(`※ セッションはサーバーレスCookieで管理しているため、強制失効（強制ログアウト）はできません。アカウントを無効化することで実質的な利用を制限できます。</p>`);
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
//# sourceMappingURL=_page.svelte-cA5DC2BW.js.map

import { an as escape_html, at as ensure_array_like, av as attr_class, ay as stringify, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/settings/health/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      const icon = (s) => s === "ok" ? "✅" : s === "warn" ? "⚠️" : "❌";
      const badgeClass = (s) => s === "ok" ? "badge-success" : s === "warn" ? "badge-warning" : "badge-error";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 9, 0);
      $$renderer2.push(`<a href="/settings" style="color:var(--primary);text-decoration:none;font-size:0.875rem;">`);
      push_element($$renderer2, "a", 10, 2);
      $$renderer2.push(`← システム設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 11, 2);
      $$renderer2.push(`システムヘルスチェック</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 12, 2);
      $$renderer2.push(`各種コンポーネントの状態を確認します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="flex gap-3 mb-6">`);
      push_element($$renderer2, "div", 14, 2);
      $$renderer2.push(`<div class="badge badge-success badge-lg gap-1">`);
      push_element($$renderer2, "div", 15, 4);
      $$renderer2.push(`✅ 正常 ${escape_html(data.okCount)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="badge badge-warning badge-lg gap-1">`);
      push_element($$renderer2, "div", 16, 4);
      $$renderer2.push(`⚠️ 警告 ${escape_html(data.warnCount)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="badge badge-error badge-lg gap-1">`);
      push_element($$renderer2, "div", 17, 4);
      $$renderer2.push(`❌ エラー ${escape_html(data.errCount)}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 20, 2);
      $$renderer2.push(`<div class="card-body p-0">`);
      push_element($$renderer2, "div", 21, 4);
      $$renderer2.push(`<table class="table w-full">`);
      push_element($$renderer2, "table", 22, 6);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 23, 8);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 23, 15);
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 23, 19);
      $$renderer2.push(`チェック項目</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 23, 34);
      $$renderer2.push(`詳細</th>`);
      pop_element();
      $$renderer2.push(`<th>`);
      push_element($$renderer2, "th", 23, 45);
      $$renderer2.push(`状態</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 24, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.checks);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let c = each_array[$$index];
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 26, 12);
        $$renderer2.push(`<td class="font-medium">`);
        push_element($$renderer2, "td", 27, 14);
        $$renderer2.push(`${escape_html(icon(c.status))} ${escape_html(c.label)}</td>`);
        pop_element();
        $$renderer2.push(`<td class="text-sm text-gray-500">`);
        push_element($$renderer2, "td", 28, 14);
        $$renderer2.push(`${escape_html(c.detail)}</td>`);
        pop_element();
        $$renderer2.push(`<td>`);
        push_element($$renderer2, "td", 29, 14);
        $$renderer2.push(`<span${attr_class(`badge ${stringify(badgeClass(c.status))}`)}>`);
        push_element($$renderer2, "span", 29, 18);
        $$renderer2.push(`${escape_html(c.status)}</span>`);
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
      $$renderer2.push(` <div class="mt-4">`);
      push_element($$renderer2, "div", 37, 2);
      $$renderer2.push(`<a href="/settings/health" class="btn btn-sm btn-outline">`);
      push_element($$renderer2, "a", 38, 4);
      $$renderer2.push(`再チェック</a>`);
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
//# sourceMappingURL=_page.svelte-CKxSi5c5.js.map

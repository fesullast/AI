import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/versions/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let changeNote = "";
      function formatDate(d) {
        return new Date(d).toLocaleString("ja-JP");
      }
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 15, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link">`);
      push_element($$renderer2, "a", 16, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="mb-6">`);
      push_element($$renderer2, "div", 17, 2);
      $$renderer2.push(`<h1 class="text-2xl font-bold">`);
      push_element($$renderer2, "h1", 18, 4);
      $$renderer2.push(`バージョン管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mt-1">`);
      push_element($$renderer2, "p", 19, 4);
      $$renderer2.push(`${escape_html(data.form.title)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 27, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 28, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 29, 6);
      $$renderer2.push(`📸 スナップショット保存 <span class="text-xs font-normal text-gray-400 ml-1">`);
      push_element($$renderer2, "span", 29, 53);
      $$renderer2.push(`（#345 タイムスタンプ付き）</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/saveVersion">`);
      push_element($$renderer2, "form", 30, 6);
      $$renderer2.push(`<div class="form-control mb-3">`);
      push_element($$renderer2, "div", 34, 8);
      $$renderer2.push(`<input name="changeNote"${attr("value", changeNote)} placeholder="スナップショットのメモ（例: 公開前の状態）" class="input input-bordered"/>`);
      push_element($$renderer2, "input", 35, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 38, 8);
      $$renderer2.push(`📸 スナップショットを保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 44, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 45, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 46, 6);
      $$renderer2.push(`バージョン履歴（${escape_html(data.versions.length)}件）</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.versions.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="text-gray-400">`);
        push_element($$renderer2, "p", 48, 8);
        $$renderer2.push(`バージョン履歴がありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="overflow-x-auto">`);
        push_element($$renderer2, "div", 50, 8);
        $$renderer2.push(`<table class="table table-sm w-full">`);
        push_element($$renderer2, "table", 51, 10);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 52, 12);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 53, 14);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 53, 18);
        $$renderer2.push(`バージョン</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 53, 32);
        $$renderer2.push(`保存日時</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 53, 45);
        $$renderer2.push(`変更コメント</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 53, 60);
        $$renderer2.push(`操作</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 55, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.versions);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let ver = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 57, 16);
          $$renderer2.push(`<td class="font-mono">`);
          push_element($$renderer2, "td", 58, 18);
          $$renderer2.push(`v${escape_html(ver.version)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 59, 18);
          $$renderer2.push(`${escape_html(formatDate(ver.createdAt))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="text-sm text-gray-600">`);
          push_element($$renderer2, "td", 60, 18);
          $$renderer2.push(`${escape_html(ver.changeNote ?? "-")}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 61, 18);
          $$renderer2.push(`<form method="POST" action="?/rollback">`);
          push_element($$renderer2, "form", 62, 20);
          $$renderer2.push(`<input type="hidden" name="version"${attr("value", ver.version)}/>`);
          push_element($$renderer2, "input", 66, 22);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-xs btn-warning">`);
          push_element($$renderer2, "button", 67, 22);
          $$renderer2.push(`ロールバック</button>`);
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
        $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-Cv6QOBn2.js.map

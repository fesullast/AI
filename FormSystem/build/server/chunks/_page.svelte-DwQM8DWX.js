import { an as escape_html, at as ensure_array_like } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/settings/archive/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-1onsfng">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 13, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="svelte-1onsfng">`);
      push_element($$renderer2, "h1", 14, 2);
      $$renderer2.push(`回答データのアーカイブ</h1>`);
      pop_element();
      $$renderer2.push(` <p class="desc svelte-1onsfng">`);
      push_element($$renderer2, "p", 15, 2);
      $$renderer2.push(`古い回答データをJSONファイルに書き出してDBから削除します。アーカイブ後の復元はできません。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert success svelte-1onsfng">`);
        push_element($$renderer2, "div", 18, 4);
        $$renderer2.push(`アーカイブ完了: ${escape_html(form.archived)}件を保存しました。</div>`);
        pop_element();
      } else if (form?.error) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="alert error svelte-1onsfng">`);
        push_element($$renderer2, "div", 20, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <section class="card svelte-1onsfng">`);
      push_element($$renderer2, "section", 23, 2);
      $$renderer2.push(`<h2 class="svelte-1onsfng">`);
      push_element($$renderer2, "h2", 24, 4);
      $$renderer2.push(`全フォーム一括アーカイブ</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/archiveAll" class="svelte-1onsfng">`);
      push_element($$renderer2, "form", 25, 4);
      $$renderer2.push(`<label class="svelte-1onsfng">`);
      push_element($$renderer2, "label", 26, 6);
      $$renderer2.push(`対象: <input type="number" name="beforeDays" value="365" min="1" class="svelte-1onsfng"/>`);
      push_element($$renderer2, "input", 27, 12);
      pop_element();
      $$renderer2.push(` 日以上前のデータ</label>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-danger svelte-1onsfng">`);
      push_element($$renderer2, "button", 29, 6);
      $$renderer2.push(`アーカイブ実行</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="card svelte-1onsfng">`);
      push_element($$renderer2, "section", 33, 2);
      $$renderer2.push(`<h2 class="svelte-1onsfng">`);
      push_element($$renderer2, "h2", 34, 4);
      $$renderer2.push(`フォーム別アーカイブ</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/archiveForm" class="svelte-1onsfng">`);
      push_element($$renderer2, "form", 35, 4);
      $$renderer2.push(`<label class="svelte-1onsfng">`);
      push_element($$renderer2, "label", 36, 6);
      $$renderer2.push(`フォーム: <select name="formId" required="" class="svelte-1onsfng">`);
      push_element($$renderer2, "select", 38, 8);
      $$renderer2.option({ value: "" }, ($$renderer3) => {
        push_element($$renderer3, "option", 39, 10);
        $$renderer3.push(`-- 選択 --`);
        pop_element();
      });
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.forms);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let f = each_array[$$index];
        $$renderer2.option({ value: f.id }, ($$renderer3) => {
          push_element($$renderer3, "option", 41, 12);
          $$renderer3.push(`${escape_html(f.title)} (ID:${escape_html(f.id)})`);
          pop_element();
        });
      }
      $$renderer2.push(`<!--]--></select>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="svelte-1onsfng">`);
      push_element($$renderer2, "label", 45, 6);
      $$renderer2.push(`対象: <input type="number" name="beforeDays" value="365" min="1" class="svelte-1onsfng"/>`);
      push_element($$renderer2, "input", 46, 12);
      pop_element();
      $$renderer2.push(` 日以上前</label>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-danger svelte-1onsfng">`);
      push_element($$renderer2, "button", 48, 6);
      $$renderer2.push(`アーカイブ実行</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.archiveFiles.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<section class="card svelte-1onsfng">`);
        push_element($$renderer2, "section", 53, 4);
        $$renderer2.push(`<h2 class="svelte-1onsfng">`);
        push_element($$renderer2, "h2", 54, 6);
        $$renderer2.push(`アーカイブファイル一覧</h2>`);
        pop_element();
        $$renderer2.push(` <ul class="file-list svelte-1onsfng">`);
        push_element($$renderer2, "ul", 55, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.archiveFiles);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let file = each_array_1[$$index_1];
          $$renderer2.push(`<li>`);
          push_element($$renderer2, "li", 57, 10);
          $$renderer2.push(`📦 ${escape_html(file)}</li>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></ul>`);
        pop_element();
        $$renderer2.push(`</section>`);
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
//# sourceMappingURL=_page.svelte-DwQM8DWX.js.map

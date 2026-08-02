import { an as escape_html, at as ensure_array_like, az as attr_style, au as attr, am as derived, ay as stringify } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/categories/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let editingId = null;
      const tree = derived(() => () => {
        const map = /* @__PURE__ */ new Map();
        const roots = [];
        for (const cat of data.categories) {
          map.set(cat.id, { cat, children: [] });
        }
        for (const cat of data.categories) {
          const node = map.get(cat.id);
          if (cat.parentId) {
            const parent = map.get(cat.parentId);
            if (parent) parent.children.push(node);
            else roots.push(node);
          } else {
            roots.push(node);
          }
        }
        return roots;
      });
      function flattenTree(nodes, depth = 0) {
        const result = [];
        for (const node of nodes) {
          result.push({ cat: node.cat, depth });
          result.push(...flattenTree(node.children, depth + 1));
        }
        return result;
      }
      const flatList = derived(() => flattenTree(tree()()));
      function getParentOptions(excludeId) {
        return data.categories.filter((c) => c.id !== excludeId);
      }
      $$renderer2.push(`<div class="page svelte-1j9imt4">`);
      push_element($$renderer2, "div", 67, 0);
      $$renderer2.push(`<a href="/forms" class="back-link">`);
      push_element($$renderer2, "a", 68, 2);
      $$renderer2.push(`← フォーム管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-1j9imt4">`);
      push_element($$renderer2, "header", 69, 2);
      $$renderer2.push(`<h1 class="page-title svelte-1j9imt4">`);
      push_element($$renderer2, "h1", 70, 4);
      $$renderer2.push(`カテゴリ管理</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-1j9imt4">`);
      push_element($$renderer2, "button", 71, 4);
      $$renderer2.push(`${escape_html("＋ カテゴリ追加")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-1j9imt4">`);
        push_element($$renderer2, "div", 78, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.categories.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-1j9imt4">`);
        push_element($$renderer2, "div", 140, 4);
        $$renderer2.push(`<p>`);
        push_element($$renderer2, "p", 141, 6);
        $$renderer2.push(`カテゴリがまだありません。「＋ カテゴリ追加」から登録してください。</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="cat-list svelte-1j9imt4">`);
        push_element($$renderer2, "div", 144, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(flatList());
        for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
          let { cat, depth } = each_array_1[$$index_2];
          if (editingId === cat.id) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="cat-row editing svelte-1j9imt4"${attr_style("", { "margin-left": `${stringify(depth * 1.5)}rem` })}>`);
            push_element($$renderer2, "div", 148, 10);
            $$renderer2.push(`<form method="POST" action="?/update">`);
            push_element($$renderer2, "form", 149, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", cat.id)}/>`);
            push_element($$renderer2, "input", 157, 14);
            pop_element();
            $$renderer2.push(` <div class="form-row svelte-1j9imt4">`);
            push_element($$renderer2, "div", 158, 14);
            $$renderer2.push(`<label class="field svelte-1j9imt4">`);
            push_element($$renderer2, "label", 159, 16);
            $$renderer2.push(`<span class="field-label svelte-1j9imt4">`);
            push_element($$renderer2, "span", 160, 18);
            $$renderer2.push(`カテゴリ名</span>`);
            pop_element();
            $$renderer2.push(` <input type="text" name="name"${attr("value", cat.name)} class="input svelte-1j9imt4" required="" autofocus=""/>`);
            push_element($$renderer2, "input", 161, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="field field-color svelte-1j9imt4">`);
            push_element($$renderer2, "label", 164, 16);
            $$renderer2.push(`<span class="field-label svelte-1j9imt4">`);
            push_element($$renderer2, "span", 165, 18);
            $$renderer2.push(`表示色</span>`);
            pop_element();
            $$renderer2.push(` <div class="color-row svelte-1j9imt4">`);
            push_element($$renderer2, "div", 166, 18);
            $$renderer2.push(`<input type="color" name="color"${attr("value", cat.color ?? "#6366f1")} class="color-input svelte-1j9imt4"/>`);
            push_element($$renderer2, "input", 167, 20);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="field field-sort svelte-1j9imt4">`);
            push_element($$renderer2, "label", 170, 16);
            $$renderer2.push(`<span class="field-label svelte-1j9imt4">`);
            push_element($$renderer2, "span", 171, 18);
            $$renderer2.push(`表示順</span>`);
            pop_element();
            $$renderer2.push(` <input type="number" name="sortOrder"${attr("value", cat.sortOrder ?? 0)} class="input svelte-1j9imt4" min="0" step="1"/>`);
            push_element($$renderer2, "input", 172, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="field field-parent svelte-1j9imt4">`);
            push_element($$renderer2, "label", 175, 16);
            $$renderer2.push(`<span class="field-label svelte-1j9imt4">`);
            push_element($$renderer2, "span", 176, 18);
            $$renderer2.push(`親カテゴリ</span>`);
            pop_element();
            $$renderer2.push(` <select name="parentId" class="input select svelte-1j9imt4">`);
            push_element($$renderer2, "select", 177, 18);
            $$renderer2.option({ value: "" }, ($$renderer3) => {
              push_element($$renderer3, "option", 178, 20);
              $$renderer3.push(`（ルートカテゴリ）`);
              pop_element();
            });
            $$renderer2.push(`<!--[-->`);
            const each_array_2 = ensure_array_like(getParentOptions(cat.id));
            for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
              let opt = each_array_2[$$index_1];
              $$renderer2.option({ value: opt.id, selected: cat.parentId === opt.id }, ($$renderer3) => {
                push_element($$renderer3, "option", 180, 22);
                $$renderer3.push(`${escape_html(opt.name)}`);
                pop_element();
              });
            }
            $$renderer2.push(`<!--]--></select>`);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="form-actions svelte-1j9imt4">`);
            push_element($$renderer2, "div", 185, 14);
            $$renderer2.push(`<button type="submit" class="btn btn-primary svelte-1j9imt4">`);
            push_element($$renderer2, "button", 186, 16);
            $$renderer2.push(`保存</button>`);
            pop_element();
            $$renderer2.push(` <button type="button" class="btn svelte-1j9imt4">`);
            push_element($$renderer2, "button", 187, 16);
            $$renderer2.push(`キャンセル</button>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<div class="cat-row svelte-1j9imt4"${attr_style("", { "margin-left": `${stringify(depth * 1.5)}rem` })}>`);
            push_element($$renderer2, "div", 193, 10);
            if (depth > 0) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="tree-indent svelte-1j9imt4">`);
              push_element($$renderer2, "span", 195, 14);
              $$renderer2.push(`└</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <div class="cat-accent svelte-1j9imt4"${attr_style("", { background: cat.color ?? "#6366f1" })}>`);
            push_element($$renderer2, "div", 197, 12);
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="cat-info svelte-1j9imt4">`);
            push_element($$renderer2, "div", 198, 12);
            $$renderer2.push(`<span class="cat-name svelte-1j9imt4">`);
            push_element($$renderer2, "span", 199, 14);
            $$renderer2.push(`${escape_html(cat.name)}</span>`);
            pop_element();
            $$renderer2.push(` <span class="cat-meta svelte-1j9imt4">`);
            push_element($$renderer2, "span", 200, 14);
            $$renderer2.push(`順: ${escape_html(cat.sortOrder ?? 0)} | ${escape_html(cat.color ?? "#6366f1")} `);
            if (cat.parentId) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`| 親: ${escape_html(data.categories.find((c) => c.id === cat.parentId)?.name ?? "?")}`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="cat-actions svelte-1j9imt4">`);
            push_element($$renderer2, "div", 207, 12);
            $$renderer2.push(`<button class="btn btn-sm svelte-1j9imt4">`);
            push_element($$renderer2, "button", 208, 14);
            $$renderer2.push(`編集</button>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/delete">`);
            push_element($$renderer2, "form", 209, 14);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", cat.id)}/>`);
            push_element($$renderer2, "input", 213, 16);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-sm btn-danger svelte-1j9imt4">`);
            push_element($$renderer2, "button", 214, 16);
            $$renderer2.push(`削除</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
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
//# sourceMappingURL=_page.svelte-8rfU9XQV.js.map

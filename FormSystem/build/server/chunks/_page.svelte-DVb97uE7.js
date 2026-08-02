import { an as escape_html, av as attr_class, at as ensure_array_like, az as attr_style, au as attr, ay as stringify, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const readOnly = derived(() => data.publicReadOnly === true);
      let copiedId = null;
      let activeCatId = "all";
      let viewMode = "list";
      const categories = derived(() => data.categories ?? []);
      const filteredForms = derived(
        () => data.forms
      );
      function countForCat(id) {
        if (id === "all") return data.forms.length;
        if (id === null) return data.forms.filter((f) => f.category == null).length;
        const cat = categories().find((c) => c.id === id);
        return data.forms.filter((f) => f.category?.name === cat?.name).length;
      }
      $$renderer2.push(`<div class="page svelte-1bumlfd">`);
      push_element($$renderer2, "div", 142, 0);
      $$renderer2.push(`<div class="tool-links">`);
      push_element($$renderer2, "div", 143, 2);
      $$renderer2.push(`<a href="/templates" class="tool-link">`);
      push_element($$renderer2, "a", 144, 4);
      $$renderer2.push(`📄 テンプレート</a>`);
      pop_element();
      $$renderer2.push(` <a href="/categories" class="tool-link">`);
      push_element($$renderer2, "a", 145, 4);
      $$renderer2.push(`🗂 カテゴリ管理</a>`);
      pop_element();
      $$renderer2.push(` <a href="/approval" class="tool-link">`);
      push_element($$renderer2, "a", 146, 4);
      $$renderer2.push(`✅ 承認フロー</a>`);
      pop_element();
      $$renderer2.push(` <a href="/forms/drafts" class="tool-link">`);
      push_element($$renderer2, "a", 147, 4);
      $$renderer2.push(`📝 下書き管理</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 149, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 150, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 151, 6);
      $$renderer2.push(`📋 フォーム管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 152, 6);
      $$renderer2.push(`全 ${escape_html(data.forms.length)} 件</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="header-actions svelte-1bumlfd">`);
      push_element($$renderer2, "div", 154, 4);
      if (readOnly()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="readonly-pill svelte-1bumlfd">`);
        push_element($$renderer2, "span", 156, 8);
        $$renderer2.push(`👁 閲覧のみ（ログインで編集可）</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="view-toggle svelte-1bumlfd">`);
      push_element($$renderer2, "div", 158, 6);
      $$renderer2.push(`<button${attr_class("toggle-btn svelte-1bumlfd", void 0, { "active": viewMode === "list" })}>`);
      push_element($$renderer2, "button", 159, 8);
      $$renderer2.push(`☰ 一覧</button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("toggle-btn svelte-1bumlfd", void 0, { "active": viewMode === "graph" })}>`);
      push_element($$renderer2, "button", 160, 8);
      $$renderer2.push(`📊 遷移図</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (!readOnly()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button class="btn btn-primary">`);
        push_element($$renderer2, "button", 163, 8);
        $$renderer2.push(`${escape_html("＋ フォーム作成")}</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="cat-tabs svelte-1bumlfd">`);
        push_element($$renderer2, "div", 200, 2);
        $$renderer2.push(`<button${attr_class("cat-tab svelte-1bumlfd", void 0, { "active": activeCatId === "all" })}>`);
        push_element($$renderer2, "button", 201, 4);
        $$renderer2.push(`すべて <span class="tab-count svelte-1bumlfd">`);
        push_element($$renderer2, "span", 204, 6);
        $$renderer2.push(`${escape_html(countForCat("all"))}</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_1 = ensure_array_like(categories());
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let cat = each_array_1[$$index_1];
          $$renderer2.push(`<button${attr_class("cat-tab svelte-1bumlfd", void 0, { "active": activeCatId === cat.id })}${attr_style("", { "--dot-color": cat.color ?? "#94a3b8" })}>`);
          push_element($$renderer2, "button", 207, 6);
          $$renderer2.push(`<span class="cat-dot svelte-1bumlfd"${attr_style("", { background: cat.color ?? "#94a3b8" })}>`);
          push_element($$renderer2, "span", 210, 8);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` ${escape_html(cat.name)} <span class="tab-count svelte-1bumlfd">`);
          push_element($$renderer2, "span", 212, 8);
          $$renderer2.push(`${escape_html(countForCat(cat.id))}</span>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        if (data.forms.some((f) => f.category == null)) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<button${attr_class("cat-tab svelte-1bumlfd", void 0, { "active": activeCatId === null })}>`);
          push_element($$renderer2, "button", 216, 6);
          $$renderer2.push(`未分類 <span class="tab-count svelte-1bumlfd">`);
          push_element($$renderer2, "span", 219, 8);
          $$renderer2.push(`${escape_html(countForCat(null))}</span>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` `);
        if (filteredForms().length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="empty-state svelte-1bumlfd">`);
          push_element($$renderer2, "div", 226, 4);
          $$renderer2.push(`<div class="empty-icon svelte-1bumlfd">`);
          push_element($$renderer2, "div", 227, 6);
          $$renderer2.push(`📋</div>`);
          pop_element();
          $$renderer2.push(` <p>`);
          push_element($$renderer2, "p", 228, 6);
          $$renderer2.push(`${escape_html(
            "フォームがまだありません。「＋ フォーム作成」から追加してください。"
          )}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="form-grid svelte-1bumlfd">`);
          push_element($$renderer2, "div", 231, 4);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(filteredForms());
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let f = each_array_2[$$index_2];
            $$renderer2.push(`<article class="form-card svelte-1bumlfd">`);
            push_element($$renderer2, "article", 233, 8);
            $$renderer2.push(`<div class="card-stripe svelte-1bumlfd"${attr_style("", { background: f.category?.color ?? "var(--border)" })}>`);
            push_element($$renderer2, "div", 234, 10);
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="card-body svelte-1bumlfd">`);
            push_element($$renderer2, "div", 235, 10);
            $$renderer2.push(`<div class="card-meta svelte-1bumlfd">`);
            push_element($$renderer2, "div", 236, 12);
            if (f.category) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="badge"${attr_style("", { background: f.category.color + "22", color: f.category.color })}>`);
              push_element($$renderer2, "span", 238, 16);
              $$renderer2.push(`${escape_html(f.category.name)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <span${attr_class("badge", void 0, {
              "badge-green": f.status === "published",
              "badge-gray": f.status !== "published"
            })}>`);
            push_element($$renderer2, "span", 242, 14);
            $$renderer2.push(`${escape_html(f.status === "published" ? "公開中" : "下書き")}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <h2 class="card-title svelte-1bumlfd">`);
            push_element($$renderer2, "h2", 247, 12);
            $$renderer2.push(`${escape_html(f.title)}</h2>`);
            pop_element();
            $$renderer2.push(` <p class="card-date svelte-1bumlfd">`);
            push_element($$renderer2, "p", 248, 12);
            $$renderer2.push(`更新: ${escape_html(f.updatedAt.slice(0, 10))}</p>`);
            pop_element();
            $$renderer2.push(` <div class="card-stats svelte-1bumlfd">`);
            push_element($$renderer2, "div", 249, 12);
            $$renderer2.push(`<span title="閲覧数">`);
            push_element($$renderer2, "span", 250, 14);
            $$renderer2.push(`👁 ${escape_html(f.viewCount ?? 0)}</span>`);
            pop_element();
            $$renderer2.push(` <span title="送信数">`);
            push_element($$renderer2, "span", 251, 14);
            $$renderer2.push(`📨 ${escape_html(f.entryCount ?? 0)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` `);
            if (f.status === "published") {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div class="card-url svelte-1bumlfd">`);
              push_element($$renderer2, "div", 255, 14);
              $$renderer2.push(`<a${attr("href", `/form/${stringify(f.id)}`)} target="_blank" class="url-text svelte-1bumlfd">`);
              push_element($$renderer2, "a", 256, 16);
              $$renderer2.push(`/form/${escape_html(f.id)}</a>`);
              pop_element();
              $$renderer2.push(` <button class="copy-btn svelte-1bumlfd" title="URLをコピー">`);
              push_element($$renderer2, "button", 257, 16);
              $$renderer2.push(`${escape_html(copiedId === f.id ? "✓" : "📋")}</button>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <div class="card-actions svelte-1bumlfd">`);
            push_element($$renderer2, "div", 263, 12);
            if (readOnly()) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<a${attr("href", `/forms/${stringify(f.id)}/preview`)} class="btn btn-sm">`);
              push_element($$renderer2, "a", 265, 16);
              $$renderer2.push(`👁 プレビュー</a>`);
              pop_element();
              $$renderer2.push(` `);
              if (f.status === "published") {
                $$renderer2.push("<!--[0-->");
                $$renderer2.push(`<a${attr("href", `/form/${stringify(f.id)}`)} target="_blank" class="btn btn-sm btn-ghost">`);
                push_element($$renderer2, "a", 267, 18);
                $$renderer2.push(`🔗 公開ページ</a>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]-->`);
            } else {
              $$renderer2.push("<!--[-1-->");
              $$renderer2.push(`<a${attr("href", `/forms/${stringify(f.id)}`)} class="btn btn-sm">`);
              push_element($$renderer2, "a", 270, 16);
              $$renderer2.push(`編集</a>`);
              pop_element();
              $$renderer2.push(` <a${attr("href", `/forms/${stringify(f.id)}/entries`)} class="btn btn-sm">`);
              push_element($$renderer2, "a", 271, 16);
              $$renderer2.push(`データ</a>`);
              pop_element();
              $$renderer2.push(` <a${attr("href", `/forms/${stringify(f.id)}/preview`)} class="btn btn-sm btn-ghost">`);
              push_element($$renderer2, "a", 272, 16);
              $$renderer2.push(`プレビュー</a>`);
              pop_element();
              $$renderer2.push(` <a${attr("href", `/forms/${stringify(f.id)}/print`)} class="btn btn-sm btn-ghost">`);
              push_element($$renderer2, "a", 273, 16);
              $$renderer2.push(`🖨 印刷</a>`);
              pop_element();
              $$renderer2.push(` <form method="POST" action="?/duplicate">`);
              push_element($$renderer2, "form", 274, 16);
              $$renderer2.push(`<input type="hidden" name="id"${attr("value", f.id)}/>`);
              push_element($$renderer2, "input", 275, 18);
              pop_element();
              $$renderer2.push(` <button type="submit" class="btn btn-sm btn-ghost" title="フォームを複製">`);
              push_element($$renderer2, "button", 276, 18);
              $$renderer2.push(`複製</button>`);
              pop_element();
              $$renderer2.push(`</form>`);
              pop_element();
              $$renderer2.push(` <form method="POST" action="?/delete">`);
              push_element($$renderer2, "form", 278, 16);
              $$renderer2.push(`<input type="hidden" name="id"${attr("value", f.id)}/>`);
              push_element($$renderer2, "input", 283, 18);
              pop_element();
              $$renderer2.push(` <button type="submit" class="btn btn-sm btn-danger">`);
              push_element($$renderer2, "button", 284, 18);
              $$renderer2.push(`削除</button>`);
              pop_element();
              $$renderer2.push(`</form>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</article>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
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
//# sourceMappingURL=_page.svelte-DVb97uE7.js.map

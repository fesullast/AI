import { au as attr, ay as stringify, an as escape_html, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/embed/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      let embedType = "iframe";
      let iframeHeight = 600;
      let iframeWidth = 100;
      let widthUnit = "%";
      const iframeCode = derived(() => `<iframe
  src="${data.formUrl}"
  width="${iframeWidth}${widthUnit}"
  height="${iframeHeight}px"
  frameborder="0"
  allow="clipboard-write"
  style="border:none;border-radius:8px;"
></iframe>`);
      const currentCode = derived(
        () => iframeCode()
      );
      $$renderer2.push(`<div class="page svelte-17e3vjn">`);
      push_element($$renderer2, "div", 44, 0);
      $$renderer2.push(`<header class="page-header svelte-17e3vjn">`);
      push_element($$renderer2, "header", 45, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link svelte-17e3vjn">`);
      push_element($$renderer2, "a", 46, 4);
      $$renderer2.push(`← ビルダーに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-17e3vjn">`);
      push_element($$renderer2, "h1", 47, 4);
      $$renderer2.push(`埋め込みコード — ${escape_html(data.form.title)}</h1>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-17e3vjn">`);
      push_element($$renderer2, "div", 50, 2);
      $$renderer2.push(`<div class="type-tabs svelte-17e3vjn">`);
      push_element($$renderer2, "div", 51, 4);
      $$renderer2.push(`<button${attr_class("tab svelte-17e3vjn", void 0, { "active": embedType === "iframe" })}>`);
      push_element($$renderer2, "button", 52, 6);
      $$renderer2.push(`📦 iFrame</button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("tab svelte-17e3vjn", void 0, { "active": embedType === "link" })}>`);
      push_element($$renderer2, "button", 55, 6);
      $$renderer2.push(`🔗 リンク</button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("tab svelte-17e3vjn", void 0, { "active": embedType === "js" })}>`);
      push_element($$renderer2, "button", 58, 6);
      $$renderer2.push(`⚡ JS ウィジェット</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="options svelte-17e3vjn">`);
        push_element($$renderer2, "div", 64, 6);
        $$renderer2.push(`<label class="opt-label svelte-17e3vjn">`);
        push_element($$renderer2, "label", 65, 8);
        $$renderer2.push(`幅 <input type="number" class="opt-input svelte-17e3vjn"${attr("value", iframeWidth)} min="1" max="2000"/>`);
        push_element($$renderer2, "input", 67, 10);
        pop_element();
        $$renderer2.push(` `);
        $$renderer2.select(
          { class: "opt-select", value: widthUnit },
          ($$renderer3) => {
            $$renderer3.option({ value: "%" }, ($$renderer4) => {
              push_element($$renderer4, "option", 69, 12);
              $$renderer4.push(`%`);
              pop_element();
            });
            $$renderer3.option({ value: "px" }, ($$renderer4) => {
              push_element($$renderer4, "option", 70, 12);
              $$renderer4.push(`px`);
              pop_element();
            });
          },
          "svelte-17e3vjn"
        );
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="opt-label svelte-17e3vjn">`);
        push_element($$renderer2, "label", 73, 8);
        $$renderer2.push(`高さ (px) <input type="number" class="opt-input svelte-17e3vjn"${attr("value", iframeHeight)} min="200" max="5000"/>`);
        push_element($$renderer2, "input", 75, 10);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <div class="code-block svelte-17e3vjn">`);
      push_element($$renderer2, "div", 80, 4);
      $$renderer2.push(`<pre class="code-pre svelte-17e3vjn">`);
      push_element($$renderer2, "pre", 81, 6);
      $$renderer2.push(`${escape_html(currentCode())}</pre>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="actions svelte-17e3vjn">`);
      push_element($$renderer2, "div", 84, 4);
      $$renderer2.push(`<button class="btn-copy svelte-17e3vjn">`);
      push_element($$renderer2, "button", 85, 6);
      $$renderer2.push(`${escape_html("📋 コードをコピー")}</button>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", data.formUrl)} target="_blank" rel="noopener noreferrer" class="btn-open svelte-17e3vjn">`);
      push_element($$renderer2, "a", 88, 6);
      $$renderer2.push(`🔗 フォームを開く</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="hint svelte-17e3vjn">`);
        push_element($$renderer2, "div", 94, 6);
        $$renderer2.push(`<strong>`);
        push_element($$renderer2, "strong", 95, 8);
        $$renderer2.push(`💡 ヒント:</strong>`);
        pop_element();
        $$renderer2.push(` iFrame を使用すると、フォームを自分のサイトに直接埋め込めます。
        ユーザーはサイトを離れずにフォームを送信できます。</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <div class="url-row svelte-17e3vjn">`);
      push_element($$renderer2, "div", 104, 4);
      $$renderer2.push(`<span class="url-label svelte-17e3vjn">`);
      push_element($$renderer2, "span", 105, 6);
      $$renderer2.push(`フォーム URL:</span>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", data.formUrl)} class="url-link svelte-17e3vjn" target="_blank" rel="noopener noreferrer">`);
      push_element($$renderer2, "a", 106, 6);
      $$renderer2.push(`${escape_html(data.formUrl)}</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-r6XWKicR.js.map

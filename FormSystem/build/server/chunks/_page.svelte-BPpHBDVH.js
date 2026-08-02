import { az as attr_style, au as attr, ay as stringify, av as attr_class, an as escape_html, am as derived } from './index2-BKG4lILL.js';
import { D as DynamicForm } from './DynamicForm-CSjAw1b6.js';
import { e as defaultSubmitLabel, f as formMaxWidthCss } from './form2-bhg5kxdo.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './html-CYlEsJIe.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/preview/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      let values = {};
      const def = derived(() => data.form.definitionJson);
      const mode = derived(() => def().mode ?? "submit");
      const submitLabel = derived(() => def().submitLabel || defaultSubmitLabel(def().mode));
      const isViewOnly = derived(() => mode() === "viewonly");
      let viewport = "pc";
      const viewportMaxWidth = derived(() => ({
        pc: formMaxWidthCss(def()) ?? "600px",
        tablet: "768px",
        sp: "375px"
      }));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="page svelte-cywa3k"${attr_style("", { background: def().bgColor ? `${def().bgColor}22` : void 0 })}>`);
        push_element($$renderer3, "div", 32, 0);
        $$renderer3.push(`<div class="toolbar svelte-cywa3k">`);
        push_element($$renderer3, "div", 33, 2);
        if (data.isGuest) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<a href="/forms" class="back-link svelte-cywa3k">`);
          push_element($$renderer3, "a", 35, 6);
          $$renderer3.push(`← フォーム一覧に戻る</a>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
          $$renderer3.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link svelte-cywa3k">`);
          push_element($$renderer3, "a", 37, 6);
          $$renderer3.push(`← ビルダーに戻る</a>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--> <span class="preview-badge svelte-cywa3k">`);
        push_element($$renderer3, "span", 39, 4);
        $$renderer3.push(`プレビューモード（データは保存されません）</span>`);
        pop_element();
        $$renderer3.push(` `);
        if (isViewOnly()) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<span class="viewonly-badge svelte-cywa3k">`);
          push_element($$renderer3, "span", 41, 6);
          $$renderer3.push(`👁 表示専用</span>`);
          pop_element();
        } else if (mode() === "register") {
          $$renderer3.push("<!--[1-->");
          $$renderer3.push(`<span class="register-badge svelte-cywa3k">`);
          push_element($$renderer3, "span", 43, 6);
          $$renderer3.push(`登録モード</span>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div class="viewport-switcher svelte-cywa3k">`);
        push_element($$renderer3, "div", 47, 4);
        $$renderer3.push(`<button type="button"${attr_class("vp-btn svelte-cywa3k", void 0, { "active": viewport === "pc" })} title="PC表示">`);
        push_element($$renderer3, "button", 48, 6);
        $$renderer3.push(`🖥 PC</button>`);
        pop_element();
        $$renderer3.push(` <button type="button"${attr_class("vp-btn svelte-cywa3k", void 0, { "active": viewport === "tablet" })} title="タブレット表示">`);
        push_element($$renderer3, "button", 55, 6);
        $$renderer3.push(`📱 タブレット</button>`);
        pop_element();
        $$renderer3.push(` <button type="button"${attr_class("vp-btn svelte-cywa3k", void 0, { "active": viewport === "sp" })} title="スマートフォン表示">`);
        push_element($$renderer3, "button", 62, 6);
        $$renderer3.push(`📲 SP</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <span class="vp-label svelte-cywa3k">`);
        push_element($$renderer3, "span", 70, 4);
        $$renderer3.push(`${escape_html(viewportMaxWidth()[viewport])}</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="card-wrap svelte-cywa3k">`);
        push_element($$renderer3, "div", 73, 2);
        $$renderer3.push(`<div class="card svelte-cywa3k"${attr_style("", { "max-width": viewportMaxWidth()[viewport] })}>`);
        push_element($$renderer3, "div", 74, 4);
        $$renderer3.push(`<h1 class="form-title svelte-cywa3k">`);
        push_element($$renderer3, "h1", 75, 6);
        $$renderer3.push(`${escape_html(data.form.title)}</h1>`);
        pop_element();
        $$renderer3.push(` `);
        if (data.form.description) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<p class="form-desc svelte-cywa3k">`);
          push_element($$renderer3, "p", 77, 8);
          $$renderer3.push(`${escape_html(data.form.description)}</p>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        DynamicForm($$renderer3, {
          definition: def(),
          preview: true,
          dbGridData: data.dbGridData,
          formId: data.form.id,
          loggedIn: !data.isGuest,
          get values() {
            return values;
          },
          set values($$value) {
            values = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        if (!isViewOnly()) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="submit-row svelte-cywa3k">`);
          push_element($$renderer3, "div", 90, 8);
          $$renderer3.push(`<button type="button"${attr_class("btn-submit svelte-cywa3k", void 0, { "register": mode() === "register" })} disabled="">`);
          push_element($$renderer3, "button", 91, 10);
          $$renderer3.push(`${escape_html(submitLabel())}（プレビュー）</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-BPpHBDVH.js.map

import { aC as head, an as escape_html, au as attr, ay as stringify, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import { D as DynamicForm } from './DynamicForm-CSjAw1b6.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './form2-bhg5kxdo.js';
import './html-CYlEsJIe.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/print/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form: actionData } = $$props;
      const def = derived(() => data.form.definitionJson);
      const ps = derived(() => def().printSettings ?? {});
      let mode = "view";
      let values = {};
      const PAPER_SIZE_CSS = {
        A3: "A3",
        A4: "A4",
        A5: "A5",
        B4: "B4",
        B5: "B5",
        Letter: "letter",
        Legal: "legal"
      };
      const MARGIN_MM = { normal: "10mm", narrow: "5mm", wide: "20mm", none: "0mm" };
      const pageStyle = derived(() => {
        if (!ps().paperSize) return "";
        const size = PAPER_SIZE_CSS[ps().paperSize] ?? "A4";
        const orient = ps().orientation ?? "portrait";
        const margin = MARGIN_MM[ps().margin ?? "normal"] ?? "10mm";
        return `@page { size: ${size} ${orient}; margin: ${margin}; }`;
      });
      const conversionSetsMap = derived(() => Object.fromEntries((data.conversionSets ?? []).map((cs) => [cs.name, cs.mappings])));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        head("1bvcdu9", $$renderer3, ($$renderer4) => {
          $$renderer4.title(($$renderer5) => {
            $$renderer5.push(`<title>${escape_html(data.form.title)} — 印刷</title>`);
          });
          if (pageStyle()) {
            $$renderer4.push("<!--[0-->");
            $$renderer4.push(`<style>{pageStyle}</style>`);
          } else {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]-->`);
        });
        $$renderer3.push(`<div class="toolbar no-print svelte-1bvcdu9">`);
        push_element($$renderer3, "div", 96, 0);
        $$renderer3.push(`<div class="toolbar-left svelte-1bvcdu9">`);
        push_element($$renderer3, "div", 97, 2);
        $$renderer3.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link svelte-1bvcdu9">`);
        push_element($$renderer3, "a", 98, 4);
        $$renderer3.push(`← ビルダー</a>`);
        pop_element();
        $$renderer3.push(` <a${attr("href", `/forms/${stringify(data.form.id)}/preview`)} class="back-link svelte-1bvcdu9">`);
        push_element($$renderer3, "a", 99, 4);
        $$renderer3.push(`プレビュー</a>`);
        pop_element();
        $$renderer3.push(` <span class="form-title svelte-1bvcdu9">`);
        push_element($$renderer3, "span", 100, 4);
        $$renderer3.push(`${escape_html(data.form.title)}</span>`);
        pop_element();
        $$renderer3.push(` `);
        if (ps().paperSize) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<span class="paper-badge svelte-1bvcdu9">`);
          push_element($$renderer3, "span", 102, 6);
          $$renderer3.push(`${escape_html(ps().paperSize)}${escape_html(ps().orientation === "landscape" ? " 横" : " 縦")}</span>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(` <div class="toolbar-center svelte-1bvcdu9">`);
        push_element($$renderer3, "div", 106, 2);
        $$renderer3.push(`<div class="mode-toggle svelte-1bvcdu9">`);
        push_element($$renderer3, "div", 107, 4);
        $$renderer3.push(`<button${attr_class("mode-btn svelte-1bvcdu9", void 0, { "active": mode === "view" })}>`);
        push_element($$renderer3, "button", 108, 6);
        $$renderer3.push(`📄 空白印刷</button>`);
        pop_element();
        $$renderer3.push(` <button${attr_class("mode-btn svelte-1bvcdu9", void 0, { "active": mode === "entry" })}>`);
        push_element($$renderer3, "button", 112, 6);
        $$renderer3.push(`✏ 入力して登録</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="toolbar-right svelte-1bvcdu9">`);
        push_element($$renderer3, "div", 119, 2);
        {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<button class="btn-print svelte-1bvcdu9">`);
          push_element($$renderer3, "button", 121, 6);
          $$renderer3.push(`🖨 印刷する</button>`);
          pop_element();
          $$renderer3.push(` <a${attr("href", `/forms/${stringify(data.form.id)}/print?auto=1`)} target="_blank" class="btn-auto svelte-1bvcdu9">`);
          push_element($$renderer3, "a", 124, 6);
          $$renderer3.push(`新ウィンドウで印刷</a>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        if (actionData?.error) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="error-bar no-print svelte-1bvcdu9">`);
          push_element($$renderer3, "div", 143, 2);
          $$renderer3.push(`${escape_html(actionData.error)}</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div${attr_class("print-page svelte-1bvcdu9", void 0, { "has-paper": !!ps().paperSize })}>`);
        push_element($$renderer3, "div", 147, 0);
        {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        DynamicForm($$renderer3, {
          definition: def(),
          preview: mode === "view",
          conversionSets: conversionSetsMap(),
          get values() {
            return values;
          },
          set values($$value) {
            values = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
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
//# sourceMappingURL=_page.svelte-Cwg0_TjD.js.map

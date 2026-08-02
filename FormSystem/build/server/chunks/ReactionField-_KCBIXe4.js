import { av as attr_class, au as attr, an as escape_html, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

ReactionField[FILENAME] = "src/lib/components/ReactionField.svelte";
function ReactionField($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, formId = null, preview = false } = $$props;
      let good = 0;
      let bad = 0;
      let voted = null;
      const goodLabel = derived(() => field.goodLabel ?? "良い");
      const badLabel = derived(() => field.badLabel ?? "悪い");
      const showCount = derived(() => field.showCount ?? true);
      $$renderer2.push(`<div class="reaction-wrap svelte-1hhaup5">`);
      push_element($$renderer2, "div", 59, 0);
      $$renderer2.push(`<button${attr_class("reaction-btn good svelte-1hhaup5", void 0, { "voted": voted === "good" })}${attr("disabled", preview, true)}${attr("title", preview ? "プレビューでは投票できません" : goodLabel())}>`);
      push_element($$renderer2, "button", 60, 2);
      $$renderer2.push(`<span class="reaction-icon svelte-1hhaup5">`);
      push_element($$renderer2, "span", 67, 4);
      $$renderer2.push(`👍</span>`);
      pop_element();
      $$renderer2.push(` <span class="reaction-label">`);
      push_element($$renderer2, "span", 68, 4);
      $$renderer2.push(`${escape_html(goodLabel())}</span>`);
      pop_element();
      $$renderer2.push(` `);
      if (showCount()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="reaction-count svelte-1hhaup5">`);
        push_element($$renderer2, "span", 70, 6);
        $$renderer2.push(`${escape_html(good)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("reaction-btn bad svelte-1hhaup5", void 0, { "voted": voted === "bad" })}${attr("disabled", preview, true)}${attr("title", preview ? "プレビューでは投票できません" : badLabel())}>`);
      push_element($$renderer2, "button", 74, 2);
      $$renderer2.push(`<span class="reaction-icon svelte-1hhaup5">`);
      push_element($$renderer2, "span", 81, 4);
      $$renderer2.push(`👎</span>`);
      pop_element();
      $$renderer2.push(` <span class="reaction-label">`);
      push_element($$renderer2, "span", 82, 4);
      $$renderer2.push(`${escape_html(badLabel())}</span>`);
      pop_element();
      $$renderer2.push(` `);
      if (showCount()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="reaction-count svelte-1hhaup5">`);
        push_element($$renderer2, "span", 84, 6);
        $$renderer2.push(`${escape_html(bad)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></button>`);
      pop_element();
      $$renderer2.push(` `);
      if (preview) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="preview-note svelte-1hhaup5">`);
        push_element($$renderer2, "span", 89, 4);
        $$renderer2.push(`（プレビュー）</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    ReactionField
  );
}
ReactionField.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { ReactionField as default };
//# sourceMappingURL=ReactionField-_KCBIXe4.js.map

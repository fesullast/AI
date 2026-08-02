import { at as ensure_array_like, av as attr_class, au as attr, an as escape_html, aA as bind_props, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

EvaluationField[FILENAME] = "src/lib/components/EvaluationField.svelte";
function EvaluationField($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, values = {} } = $$props;
      const maxStars = derived(() => field.maxStars ?? 5);
      const showComment = derived(() => field.showComment ?? true);
      const commentMax = derived(() => field.commentMaxLength ?? 500);
      const commentPh = derived(() => field.commentPlaceholder ?? "コメントを入力してください");
      const starLabels = derived(() => field.starLabels ?? []);
      function parse(raw = values[field.name]) {
        if (!raw) return { rating: 0, comment: "" };
        if (typeof raw === "object") {
          const obj = raw;
          return {
            rating: Number(obj.rating ?? 0),
            comment: String(obj.comment ?? "")
          };
        }
        try {
          return JSON.parse(String(raw));
        } catch {
          return { rating: 0, comment: "" };
        }
      }
      const initial = parse();
      let rating = initial.rating;
      let comment = initial.comment;
      const stars = derived(() => Array.from({ length: maxStars() }, (_, i) => i + 1));
      $$renderer2.push(`<div class="eval-wrap svelte-1x7zpoa">`);
      push_element($$renderer2, "div", 66, 0);
      $$renderer2.push(`<div class="stars-row svelte-1x7zpoa">`);
      push_element($$renderer2, "div", 68, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(stars());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let s = each_array[$$index];
        $$renderer2.push(`<button type="button"${attr_class("star svelte-1x7zpoa", void 0, { "filled": s <= rating })}${attr("title", starLabels()[s - 1] ?? `${s}点`)}>`);
        push_element($$renderer2, "button", 70, 6);
        $$renderer2.push(`★</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (rating > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="star-label svelte-1x7zpoa">`);
        push_element($$renderer2, "span", 81, 6);
        $$renderer2.push(`${escape_html(starLabels()[rating - 1] ?? `${rating} / ${maxStars()}`)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (showComment()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<textarea class="eval-comment svelte-1x7zpoa"${attr("placeholder", commentPh())}${attr("maxlength", commentMax())}${attr("rows", 3)}>`);
        push_element($$renderer2, "textarea", 89, 4);
        const $$body = escape_html(comment);
        if ($$body) {
          $$renderer2.push(`${$$body}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(` <div class="char-count svelte-1x7zpoa">`);
        push_element($$renderer2, "div", 97, 4);
        $$renderer2.push(`${escape_html(comment.length)} / ${escape_html(commentMax())}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <input type="hidden"${attr("name", field.name)}${attr("value", JSON.stringify({ rating, comment }))}/>`);
      push_element($$renderer2, "input", 101, 2);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { values });
    },
    EvaluationField
  );
}
EvaluationField.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { EvaluationField as default };
//# sourceMappingURL=EvaluationField-D0kU-hfB.js.map

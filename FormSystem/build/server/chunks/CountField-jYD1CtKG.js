import { an as escape_html, at as ensure_array_like, am as derived } from './index2-BKG4lILL.js';
import { o as onDestroy } from './index-server-C4eXIGCv.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

CountField[FILENAME] = "src/lib/components/CountField.svelte";
function CountField($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, values = {} } = $$props;
      function resolveTarget() {
        let src = null;
        if (field.targetMode === "field" && field.targetField) {
          src = String(values[field.targetField] ?? "");
        } else {
          src = field.targetDatetime ?? null;
        }
        if (!src) return null;
        const d = new Date(src);
        return isNaN(d.getTime()) ? null : d;
      }
      function calcParts() {
        const target = resolveTarget();
        if (!target) return null;
        const now = /* @__PURE__ */ new Date();
        const mode = field.countMode ?? "countdown";
        const diffMs = mode === "countdown" ? target.getTime() - now.getTime() : now.getTime() - target.getTime();
        const negative = diffMs < 0;
        const abs = Math.abs(diffMs);
        const totalSec = Math.floor(abs / 1e3);
        return {
          days: Math.floor(totalSec / 86400),
          hours: Math.floor(totalSec % 86400 / 3600),
          minutes: Math.floor(totalSec % 3600 / 60),
          seconds: totalSec % 60,
          negative
        };
      }
      let parts = calcParts();
      onDestroy(() => {
      });
      const showDays = derived(() => field.showDays ?? true);
      const showHours = derived(() => field.showHours ?? true);
      const showMinutes = derived(() => field.showMinutes ?? true);
      const showSeconds = derived(() => field.showSeconds ?? true);
      function pad(n) {
        return String(n).padStart(2, "0");
      }
      const units = derived(() => [
        { value: parts?.days ?? 0, unit: "日", show: showDays() },
        { value: parts?.hours ?? 0, unit: "時間", show: showHours() },
        { value: parts?.minutes ?? 0, unit: "分", show: showMinutes() },
        { value: parts?.seconds ?? 0, unit: "秒", show: showSeconds() }
      ]);
      $$renderer2.push(`<div class="count-wrap svelte-1o94hz3">`);
      push_element($$renderer2, "div", 85, 0);
      if (parts === null) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="count-nodata svelte-1o94hz3">`);
        push_element($$renderer2, "span", 87, 4);
        $$renderer2.push(`目標日時が設定されていません</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        if (parts.negative && (field.countMode ?? "countdown") === "countdown" && field.expiredText) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="count-expired svelte-1o94hz3">`);
          push_element($$renderer2, "span", 90, 6);
          $$renderer2.push(`${escape_html(field.expiredText)}</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="count-display svelte-1o94hz3">`);
          push_element($$renderer2, "div", 92, 6);
          if (field.prefixText) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="count-prefix svelte-1o94hz3">`);
            push_element($$renderer2, "span", 94, 10);
            $$renderer2.push(`${escape_html(field.prefixText)}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <!--[-->`);
          const each_array = ensure_array_like(units());
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let u = each_array[$$index];
            if (u.show) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="count-block svelte-1o94hz3">`);
              push_element($$renderer2, "span", 98, 12);
              $$renderer2.push(`<span class="count-num svelte-1o94hz3">`);
              push_element($$renderer2, "span", 99, 14);
              $$renderer2.push(`${escape_html(pad(u.value))}</span>`);
              pop_element();
              $$renderer2.push(` <span class="count-unit svelte-1o94hz3">`);
              push_element($$renderer2, "span", 100, 14);
              $$renderer2.push(`${escape_html(u.unit)}</span>`);
              pop_element();
              $$renderer2.push(`</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]--> `);
          if (field.suffixText) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="count-suffix svelte-1o94hz3">`);
            push_element($$renderer2, "span", 105, 10);
            $$renderer2.push(`${escape_html(field.suffixText)}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    CountField
  );
}
CountField.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { CountField as default };
//# sourceMappingURL=CountField-jYD1CtKG.js.map

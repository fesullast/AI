import { av as attr_class, an as escape_html, au as attr, aA as bind_props, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

VoiceControl[FILENAME] = "src/lib/components/VoiceControl.svelte";
function VoiceControl($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, values = {}, preview = false } = $$props;
      const voiceMode = derived(() => field?.voiceMode ?? "input");
      const triggerConditions = derived(() => field?.triggerConditions ?? []);
      const conditionCount = derived(() => triggerConditions().length);
      if (voiceMode() === "input") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div${attr_class("voice-input svelte-1a5q9sh", void 0, { "preview": preview })}>`);
        push_element($$renderer2, "div", 299, 2);
        {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="unsupported-warning svelte-1a5q9sh" role="alert">`);
          push_element($$renderer2, "div", 301, 6);
          $$renderer2.push(`⚠ このブラウザは音声認識に対応していません。Chrome または Edge をお使いください。</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else if (voiceMode() === "trigger") {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div${attr_class("voice-trigger svelte-1a5q9sh", void 0, { "preview": preview })}>`);
        push_element($$renderer2, "div", 340, 2);
        if (preview) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="trigger-card preview-placeholder svelte-1a5q9sh">`);
          push_element($$renderer2, "div", 342, 6);
          $$renderer2.push(`<span class="trigger-icon svelte-1a5q9sh" aria-hidden="true">`);
          push_element($$renderer2, "span", 343, 8);
          $$renderer2.push(`🔊</span>`);
          pop_element();
          $$renderer2.push(` <span class="preview-label svelte-1a5q9sh">`);
          push_element($$renderer2, "span", 344, 8);
          $$renderer2.push(`音声トリガー: ${escape_html(conditionCount())} 条件（読み取り専用）</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="trigger-card svelte-1a5q9sh" role="status"${attr("aria-label", `音声トリガー: ${conditionCount()} 条件`)}>`);
          push_element($$renderer2, "div", 347, 6);
          $$renderer2.push(`<div class="trigger-header svelte-1a5q9sh">`);
          push_element($$renderer2, "div", 348, 8);
          $$renderer2.push(`<span class="trigger-icon svelte-1a5q9sh" aria-hidden="true">`);
          push_element($$renderer2, "span", 349, 10);
          $$renderer2.push(`🔊</span>`);
          pop_element();
          $$renderer2.push(` <span class="trigger-title svelte-1a5q9sh">`);
          push_element($$renderer2, "span", 350, 10);
          $$renderer2.push(`音声トリガー: ${escape_html(conditionCount())} 条件</span>`);
          pop_element();
          $$renderer2.push(` `);
          {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> `);
          {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(` `);
          if (triggerConditions().some((c) => c.action === "record")) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="unsupported-warning svelte-1a5q9sh" role="alert">`);
            push_element($$renderer2, "div", 360, 10);
            $$renderer2.push(`⚠ このブラウザは音声認識に対応していません。録音トリガーは機能しません。</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> `);
          if (triggerConditions().some((c) => c.action === "speak")) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="unsupported-warning svelte-1a5q9sh" role="alert">`);
            push_element($$renderer2, "div", 366, 10);
            $$renderer2.push(`⚠ このブラウザは音声合成に対応していません。読み上げトリガーは機能しません。</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      bind_props($$props, { values });
    },
    VoiceControl
  );
}
VoiceControl.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { VoiceControl as default };
//# sourceMappingURL=VoiceControl-DdHdA8Nh.js.map

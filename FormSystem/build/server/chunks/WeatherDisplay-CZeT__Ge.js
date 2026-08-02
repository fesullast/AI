import { F as FILENAME } from './constants-iYvHctYb.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import './index2-BKG4lILL.js';

WeatherDisplay[FILENAME] = "src/lib/components/WeatherDisplay.svelte";
function WeatherDisplay($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, values = {}, preview = false } = $$props;
      $$renderer2.push(`<div class="weather-card svelte-4mz3a2">`);
      push_element($$renderer2, "div", 157, 0);
      {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="weather-empty svelte-4mz3a2">`);
        push_element($$renderer2, "div", 194, 4);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 195, 6);
        $$renderer2.push(`天気情報を取得しています…</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    WeatherDisplay
  );
}
WeatherDisplay.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { WeatherDisplay as default };
//# sourceMappingURL=WeatherDisplay-CZeT__Ge.js.map

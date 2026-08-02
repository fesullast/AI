import { av as attr_class, au as attr, an as escape_html, aA as bind_props, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

MapField[FILENAME] = "src/lib/components/MapField.svelte";
function MapField($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        field,
        value = "",
        onValueChange,
        preview = false,
        fieldId = "map-field"
      } = $$props;
      const mapMode = derived(() => field?.mapMode ?? "coordinate");
      let searchQuery = "";
      let showResults = false;
      let isSearching = false;
      $$renderer2.push(`<div${attr_class("map-field svelte-1kh2itm", void 0, { "preview": preview })}>`);
      push_element($$renderer2, "div", 296, 0);
      if (mapMode() === "address" && !preview) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="search-bar svelte-1kh2itm">`);
        push_element($$renderer2, "div", 299, 4);
        $$renderer2.push(`<div class="search-input-wrap svelte-1kh2itm">`);
        push_element($$renderer2, "div", 300, 6);
        $$renderer2.push(`<input type="text" class="search-input svelte-1kh2itm" placeholder="住所を入力して検索..."${attr("value", searchQuery)}${attr("disabled", isSearching, true)} aria-label="住所検索"${attr("aria-expanded", showResults)} aria-haspopup="listbox"/>`);
        push_element($$renderer2, "input", 301, 8);
        pop_element();
        $$renderer2.push(` <button type="button" class="search-btn svelte-1kh2itm"${attr("disabled", !searchQuery.trim(), true)} aria-label="検索実行">`);
        push_element($$renderer2, "button", 313, 8);
        $$renderer2.push(`${escape_html("検索")}</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div${attr("id", fieldId)}${attr_class("map-container svelte-1kh2itm", void 0, { "no-interaction": preview })} aria-label="地図" role="img">`);
      push_element($$renderer2, "div", 342, 2);
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="map-hint svelte-1kh2itm">`);
        push_element($$renderer2, "div", 372, 4);
        if (preview) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`座標が設定されていません`);
        } else if (mapMode() === "coordinate") {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`地図をクリックして座標を設定してください`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`住所を検索してマーカーを設定してください`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      bind_props($$props, { value });
    },
    MapField
  );
}
MapField.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { MapField as default };
//# sourceMappingURL=MapField-Bt4YSaes.js.map

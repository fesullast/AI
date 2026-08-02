import { au as attr, ay as stringify, an as escape_html, az as attr_style, at as ensure_array_like, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/profiler/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const scoreColor = derived(() => data.complexityScore < 20 ? "#22c55e" : data.complexityScore < 50 ? "#f59e0b" : "#ef4444");
      const scoreLabel = derived(() => data.complexityScore < 20 ? "良好" : data.complexityScore < 50 ? "注意" : "重い");
      $$renderer2.push(`<div class="page svelte-1r70r7r">`);
      push_element($$renderer2, "div", 19, 0);
      $$renderer2.push(`<header class="page-header svelte-1r70r7r">`);
      push_element($$renderer2, "header", 20, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link svelte-1r70r7r">`);
      push_element($$renderer2, "a", 21, 4);
      $$renderer2.push(`← フォーム詳細</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-1r70r7r">`);
      push_element($$renderer2, "h1", 22, 4);
      $$renderer2.push(`パフォーマンスプロファイラー — ${escape_html(data.form.title)}</h1>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="summary-grid svelte-1r70r7r">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<div class="stat-card svelte-1r70r7r">`);
      push_element($$renderer2, "div", 26, 4);
      $$renderer2.push(`<div class="stat-label svelte-1r70r7r">`);
      push_element($$renderer2, "div", 27, 6);
      $$renderer2.push(`フィールド数</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-1r70r7r">`);
      push_element($$renderer2, "div", 28, 6);
      $$renderer2.push(`${escape_html(data.fieldCount)}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-1r70r7r">`);
      push_element($$renderer2, "div", 30, 4);
      $$renderer2.push(`<div class="stat-label svelte-1r70r7r">`);
      push_element($$renderer2, "div", 31, 6);
      $$renderer2.push(`ページ数</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-1r70r7r">`);
      push_element($$renderer2, "div", 32, 6);
      $$renderer2.push(`${escape_html(data.pages)}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-1r70r7r">`);
      push_element($$renderer2, "div", 34, 4);
      $$renderer2.push(`<div class="stat-label svelte-1r70r7r">`);
      push_element($$renderer2, "div", 35, 6);
      $$renderer2.push(`総回答数</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-1r70r7r">`);
      push_element($$renderer2, "div", 36, 6);
      $$renderer2.push(`${escape_html(data.totalEntries.toLocaleString())}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-1r70r7r"${attr_style(`border-left: 4px solid ${scoreColor()}`)}>`);
      push_element($$renderer2, "div", 38, 4);
      $$renderer2.push(`<div class="stat-label svelte-1r70r7r">`);
      push_element($$renderer2, "div", 39, 6);
      $$renderer2.push(`複雑度スコア</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-1r70r7r"${attr_style(`color: ${scoreColor()}`)}>`);
      push_element($$renderer2, "div", 40, 6);
      $$renderer2.push(`${escape_html(data.complexityScore)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-sub svelte-1r70r7r">`);
      push_element($$renderer2, "div", 41, 6);
      $$renderer2.push(`${escape_html(scoreLabel())}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-1r70r7r">`);
      push_element($$renderer2, "div", 45, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1r70r7r">`);
      push_element($$renderer2, "h2", 46, 4);
      $$renderer2.push(`重いフィールド</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.heavyFields.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="ok-msg svelte-1r70r7r">`);
        push_element($$renderer2, "p", 48, 6);
        $$renderer2.push(`✅ 重いフィールドはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="field-table svelte-1r70r7r">`);
        push_element($$renderer2, "table", 50, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 51, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 51, 15);
        $$renderer2.push(`<th class="svelte-1r70r7r">`);
        push_element($$renderer2, "th", 51, 19);
        $$renderer2.push(`ラベル</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1r70r7r">`);
        push_element($$renderer2, "th", 51, 31);
        $$renderer2.push(`タイプ</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1r70r7r">`);
        push_element($$renderer2, "th", 51, 43);
        $$renderer2.push(`影響</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 52, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.heavyFields);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let hf = each_array[$$index];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 54, 12);
          $$renderer2.push(`<td class="svelte-1r70r7r">`);
          push_element($$renderer2, "td", 55, 14);
          $$renderer2.push(`${escape_html(hf.label)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-1r70r7r">`);
          push_element($$renderer2, "td", 56, 14);
          $$renderer2.push(`<code class="svelte-1r70r7r">`);
          push_element($$renderer2, "code", 56, 18);
          $$renderer2.push(`${escape_html(hf.type)}</code>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-1r70r7r">`);
          push_element($$renderer2, "td", 57, 14);
          $$renderer2.push(`レンダリング負荷大（スコア +3）</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-1r70r7r">`);
      push_element($$renderer2, "div", 65, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1r70r7r">`);
      push_element($$renderer2, "h2", 66, 4);
      $$renderer2.push(`最適化の提案</h2>`);
      pop_element();
      $$renderer2.push(` <ul class="tips svelte-1r70r7r">`);
      push_element($$renderer2, "ul", 67, 4);
      if (data.fieldCount > 30) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<li class="svelte-1r70r7r">`);
        push_element($$renderer2, "li", 69, 8);
        $$renderer2.push(`⚠ フィールド数が多いです（${escape_html(data.fieldCount)}個）。ページ区切りで分割することを推奨します。</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.heavyFields.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<li class="svelte-1r70r7r">`);
        push_element($$renderer2, "li", 72, 8);
        $$renderer2.push(`⚠ 重いフィールド（${escape_html(data.heavyFields.map((f) => f.type).join(", "))}）は遅延読み込みを検討してください。</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.pages === 1 && data.fieldCount > 15) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<li class="svelte-1r70r7r">`);
        push_element($$renderer2, "li", 75, 8);
        $$renderer2.push(`📄 ページ区切りを追加して、1ページあたりのフィールド数を減らすと体感速度が向上します。</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.complexityScore < 20) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<li class="svelte-1r70r7r">`);
        push_element($$renderer2, "li", 78, 8);
        $$renderer2.push(`✅ このフォームは軽量です。特別な最適化は不要です。</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></ul>`);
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
//# sourceMappingURL=_page.svelte-D6aj2FbD.js.map

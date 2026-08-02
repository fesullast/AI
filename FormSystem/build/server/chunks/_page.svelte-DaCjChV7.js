import { av as attr_class, au as attr, an as escape_html, at as ensure_array_like, ay as stringify, am as derived, aw as store_get, ax as unsubscribe_stores } from './index2-BKG4lILL.js';
import { p as page } from './stores-NUB7vzEC.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { h as html } from './html-CYlEsJIe.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './client-DyZtByyx.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(input)/form/[formId]/complete/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      var $$store_subs;
      let { data } = $$props;
      const entryId = derived(() => store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("id"));
      const formId = derived(() => store_get($$store_subs ??= {}, "$page", page).params.formId);
      const quiz = derived(() => data.quiz);
      const passed = derived(() => quiz() ? quiz().score >= quiz().passingScore : false);
      const personalizedEnding = derived(() => data.personalizedEnding);
      $$renderer2.push(`<div class="page svelte-1yvlj2p">`);
      push_element($$renderer2, "div", 19, 0);
      $$renderer2.push(`<div class="card svelte-1yvlj2p">`);
      push_element($$renderer2, "div", 20, 2);
      if (quiz()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="quiz-result svelte-1yvlj2p">`);
        push_element($$renderer2, "div", 23, 6);
        $$renderer2.push(`<div${attr_class("score-ring svelte-1yvlj2p", void 0, { "pass": passed(), "fail": !passed() })}>`);
        push_element($$renderer2, "div", 24, 8);
        $$renderer2.push(`<svg viewBox="0 0 120 120" class="ring-svg svelte-1yvlj2p">`);
        push_element($$renderer2, "svg", 25, 10);
        $$renderer2.push(`<circle cx="60" cy="60" r="50" class="ring-bg svelte-1yvlj2p">`);
        push_element($$renderer2, "circle", 26, 12);
        $$renderer2.push(`</circle>`);
        pop_element();
        $$renderer2.push(`<circle cx="60" cy="60" r="50"${attr_class("ring-fill svelte-1yvlj2p", void 0, { "pass": passed(), "fail": !passed() })}${attr("stroke-dasharray", `${quiz().score * 3.14} 314`)} stroke-dashoffset="0">`);
        push_element($$renderer2, "circle", 27, 12);
        $$renderer2.push(`</circle>`);
        pop_element();
        $$renderer2.push(`</svg>`);
        pop_element();
        $$renderer2.push(` <div class="score-label svelte-1yvlj2p">`);
        push_element($$renderer2, "div", 33, 10);
        $$renderer2.push(`<span class="score-pct svelte-1yvlj2p">`);
        push_element($$renderer2, "span", 34, 12);
        $$renderer2.push(`${escape_html(quiz().score)}%</span>`);
        pop_element();
        $$renderer2.push(` <span class="score-sub svelte-1yvlj2p">`);
        push_element($$renderer2, "span", 35, 12);
        $$renderer2.push(`${escape_html(quiz().correct)}/${escape_html(quiz().total)} 正解</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div${attr_class("verdict svelte-1yvlj2p", void 0, { "pass": passed(), "fail": !passed() })}>`);
        push_element($$renderer2, "div", 39, 8);
        $$renderer2.push(`${escape_html(passed() ? "🎉 合格！" : "😔 不合格")}</div>`);
        pop_element();
        $$renderer2.push(` <p class="verdict-msg svelte-1yvlj2p">`);
        push_element($$renderer2, "p", 42, 8);
        $$renderer2.push(`${escape_html(passed() ? `おめでとうございます！合格基準 (${quiz().passingScore}%) を達成しました。` : `合格基準は ${quiz().passingScore}% です。次回にチャレンジしてください。`)}</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (quiz().results.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<details class="result-details svelte-1yvlj2p">`);
          push_element($$renderer2, "details", 51, 8);
          $$renderer2.push(`<summary class="svelte-1yvlj2p">`);
          push_element($$renderer2, "summary", 52, 10);
          $$renderer2.push(`問題ごとの結果を確認する</summary>`);
          pop_element();
          $$renderer2.push(` <div class="result-list svelte-1yvlj2p">`);
          push_element($$renderer2, "div", 53, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array = ensure_array_like(quiz().results);
          for (let i = 0, $$length = each_array.length; i < $$length; i++) {
            let r = each_array[i];
            $$renderer2.push(`<div${attr_class("result-item svelte-1yvlj2p", void 0, { "ok": r.ok, "ng": !r.ok })}>`);
            push_element($$renderer2, "div", 55, 14);
            $$renderer2.push(`<div class="result-q svelte-1yvlj2p">`);
            push_element($$renderer2, "div", 56, 16);
            $$renderer2.push(`Q${escape_html(i + 1)}. ${escape_html(r.label)}</div>`);
            pop_element();
            $$renderer2.push(` <div class="result-row svelte-1yvlj2p">`);
            push_element($$renderer2, "div", 57, 16);
            $$renderer2.push(`<span${attr_class("result-badge svelte-1yvlj2p", void 0, { "ok": r.ok, "ng": !r.ok })}>`);
            push_element($$renderer2, "span", 58, 18);
            $$renderer2.push(`${escape_html(r.ok ? "✓ 正解" : "✗ 不正解")}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (!r.ok) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="result-ans svelte-1yvlj2p">`);
              push_element($$renderer2, "span", 62, 20);
              $$renderer2.push(`正解: <strong>`);
              push_element($$renderer2, "strong", 62, 49);
              $$renderer2.push(`${escape_html(r.answer)}</strong>`);
              pop_element();
              $$renderer2.push(`</span>`);
              pop_element();
              $$renderer2.push(` <span class="result-your svelte-1yvlj2p">`);
              push_element($$renderer2, "span", 63, 20);
              $$renderer2.push(`あなたの回答: ${escape_html(r.your || "（未回答）")}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</details>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div class="actions svelte-1yvlj2p">`);
        push_element($$renderer2, "div", 72, 6);
        $$renderer2.push(`<a${attr("href", `/form/${stringify(formId())}`)} class="btn-again svelte-1yvlj2p">`);
        push_element($$renderer2, "a", 73, 8);
        $$renderer2.push(`もう一度挑戦する</a>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else if (personalizedEnding()) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="icon-wrap svelte-1yvlj2p" style="background:#eef2ff; color:#4f46e5;">`);
        push_element($$renderer2, "div", 77, 6);
        $$renderer2.push(`${escape_html(personalizedEnding().icon ?? "✓")}</div>`);
        pop_element();
        $$renderer2.push(` <h1 class="title svelte-1yvlj2p">`);
        push_element($$renderer2, "h1", 80, 6);
        $$renderer2.push(`送信完了</h1>`);
        pop_element();
        $$renderer2.push(` <div class="message personalized-msg svelte-1yvlj2p">`);
        push_element($$renderer2, "div", 82, 6);
        $$renderer2.push(`${html(personalizedEnding().message)}</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (entryId()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="receipt svelte-1yvlj2p">`);
          push_element($$renderer2, "p", 84, 8);
          $$renderer2.push(`受付番号: <strong class="svelte-1yvlj2p">`);
          push_element($$renderer2, "strong", 84, 33);
          $$renderer2.push(`${escape_html(entryId())}</strong>`);
          pop_element();
          $$renderer2.push(`</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (personalizedEnding().ctaUrl) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<a${attr("href", personalizedEnding().ctaUrl)} class="btn-again svelte-1yvlj2p" style="background:#4f46e5;">`);
          push_element($$renderer2, "a", 87, 8);
          $$renderer2.push(`${escape_html(personalizedEnding().ctaLabel ?? "続ける")}</a>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<a${attr("href", `/form/${stringify(formId())}`)} class="btn-again svelte-1yvlj2p">`);
          push_element($$renderer2, "a", 91, 8);
          $$renderer2.push(`続けて入力する</a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="icon-wrap svelte-1yvlj2p">`);
        push_element($$renderer2, "div", 95, 6);
        $$renderer2.push(`✓</div>`);
        pop_element();
        $$renderer2.push(` <h1 class="title svelte-1yvlj2p">`);
        push_element($$renderer2, "h1", 96, 6);
        $$renderer2.push(`送信完了</h1>`);
        pop_element();
        $$renderer2.push(` <p class="message svelte-1yvlj2p">`);
        push_element($$renderer2, "p", 97, 6);
        $$renderer2.push(`入力ありがとうございました。</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (entryId()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="receipt svelte-1yvlj2p">`);
          push_element($$renderer2, "p", 99, 8);
          $$renderer2.push(`受付番号: <strong class="svelte-1yvlj2p">`);
          push_element($$renderer2, "strong", 99, 33);
          $$renderer2.push(`${escape_html(entryId())}</strong>`);
          pop_element();
          $$renderer2.push(`</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <a${attr("href", `/form/${stringify(formId())}`)} class="btn-again svelte-1yvlj2p">`);
        push_element($$renderer2, "a", 101, 6);
        $$renderer2.push(`続けて入力する</a>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      if ($$store_subs) unsubscribe_stores($$store_subs);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DaCjChV7.js.map

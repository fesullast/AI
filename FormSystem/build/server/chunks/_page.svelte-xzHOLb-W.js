import { an as escape_html, at as ensure_array_like, av as attr_class, ay as stringify, au as attr, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/judgment-rules/[id]/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const topLevel = derived(() => data.conditions.filter((c) => c.parentId == null));
      const childrenOf = (id) => data.conditions.filter((c) => c.parentId === id);
      function typeLabel(type) {
        return type === "field" ? "フィールド条件" : type === "formula" ? "計算式条件" : type === "rule_set" ? "区分参照" : "グループ";
      }
      $$renderer2.push(`<div class="page svelte-1coarty">`);
      push_element($$renderer2, "div", 37, 0);
      $$renderer2.push(`<a href="/judgment-rules" class="back-link svelte-1coarty">`);
      push_element($$renderer2, "a", 38, 2);
      $$renderer2.push(`← 判定条件一覧</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-1coarty">`);
      push_element($$renderer2, "header", 39, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 40, 4);
      $$renderer2.push(`<h1 class="page-title svelte-1coarty">`);
      push_element($$renderer2, "h1", 41, 6);
      $$renderer2.push(`⚖️ ${escape_html(data.ruleSet.name)}</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.ruleSet.description) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="page-subtitle svelte-1coarty">`);
        push_element($$renderer2, "p", 42, 36);
        $$renderer2.push(`${escape_html(data.ruleSet.description)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-1coarty">`);
      push_element($$renderer2, "button", 44, 4);
      $$renderer2.push(`${escape_html("+ 条件を追加")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-1coarty">`);
        push_element($$renderer2, "div", 50, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card svelte-1coarty">`);
      push_element($$renderer2, "div", 137, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1coarty">`);
      push_element($$renderer2, "h2", 138, 4);
      $$renderer2.push(`条件ツリー (${escape_html(data.conditions.length)} 件)</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.conditions.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-1coarty">`);
        push_element($$renderer2, "p", 140, 6);
        $$renderer2.push(`条件がまだありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array_6 = ensure_array_like(topLevel());
        for (let $$index_7 = 0, $$length = each_array_6.length; $$index_7 < $$length; $$index_7++) {
          let cond = each_array_6[$$index_7];
          $$renderer2.push(`<div class="cond-node svelte-1coarty">`);
          push_element($$renderer2, "div", 143, 8);
          $$renderer2.push(`<div class="cond-row svelte-1coarty">`);
          push_element($$renderer2, "div", 144, 10);
          $$renderer2.push(`<span${attr_class(`cond-badge cond-${stringify(cond.type)}`, "svelte-1coarty")}>`);
          push_element($$renderer2, "span", 145, 12);
          $$renderer2.push(`${escape_html(typeLabel(cond.type))}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (cond.type === "group") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<strong class="cond-op svelte-1coarty">`);
            push_element($$renderer2, "strong", 147, 14);
            $$renderer2.push(`${escape_html(cond.operator?.toUpperCase())} グループ</strong>`);
            pop_element();
          } else if (cond.type === "field") {
            $$renderer2.push("<!--[1-->");
            $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
            push_element($$renderer2, "span", 149, 14);
            $$renderer2.push(`<code class="svelte-1coarty">`);
            push_element($$renderer2, "code", 150, 16);
            $$renderer2.push(`${escape_html(cond.fieldName)}</code>`);
            pop_element();
            $$renderer2.push(` ${escape_html(cond.comparator)} <em>`);
            push_element($$renderer2, "em", 150, 64);
            $$renderer2.push(`${escape_html(cond.value ?? "")}</em>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
          } else if (cond.type === "formula") {
            $$renderer2.push("<!--[2-->");
            $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
            push_element($$renderer2, "span", 153, 14);
            $$renderer2.push(`計算式#${escape_html(cond.formulaId)} ${escape_html(cond.formulaComparator)} <em>`);
            push_element($$renderer2, "em", 154, 62);
            $$renderer2.push(`${escape_html(cond.formulaValue ?? "")}</em>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
          } else if (cond.type === "rule_set") {
            $$renderer2.push("<!--[3-->");
            $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
            push_element($$renderer2, "span", 157, 14);
            $$renderer2.push(`区分参照: ${escape_html(data.otherRuleSets.find((r) => r.id === cond.refRuleSetId)?.name ?? `#${cond.refRuleSetId}`)}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <form method="POST" action="?/deleteCondition" class="del-form svelte-1coarty">`);
          push_element($$renderer2, "form", 161, 12);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", cond.id)}/>`);
          push_element($$renderer2, "input", 162, 14);
          pop_element();
          $$renderer2.push(` <button class="btn-link danger svelte-1coarty" type="submit">`);
          push_element($$renderer2, "button", 163, 14);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` `);
          if (childrenOf(cond.id).length > 0) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="children svelte-1coarty">`);
            push_element($$renderer2, "div", 169, 12);
            $$renderer2.push(`<!--[-->`);
            const each_array_7 = ensure_array_like(childrenOf(cond.id));
            for (let $$index_6 = 0, $$length2 = each_array_7.length; $$index_6 < $$length2; $$index_6++) {
              let child = each_array_7[$$index_6];
              $$renderer2.push(`<div class="cond-row child-row svelte-1coarty">`);
              push_element($$renderer2, "div", 171, 16);
              $$renderer2.push(`<span${attr_class(`cond-badge cond-${stringify(child.type)}`, "svelte-1coarty")}>`);
              push_element($$renderer2, "span", 172, 18);
              $$renderer2.push(`${escape_html(typeLabel(child.type))}</span>`);
              pop_element();
              $$renderer2.push(` `);
              if (child.type === "field") {
                $$renderer2.push("<!--[0-->");
                $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
                push_element($$renderer2, "span", 174, 20);
                $$renderer2.push(`<code class="svelte-1coarty">`);
                push_element($$renderer2, "code", 174, 44);
                $$renderer2.push(`${escape_html(child.fieldName)}</code>`);
                pop_element();
                $$renderer2.push(` ${escape_html(child.comparator)} <em>`);
                push_element($$renderer2, "em", 174, 94);
                $$renderer2.push(`${escape_html(child.value ?? "")}</em>`);
                pop_element();
                $$renderer2.push(`</span>`);
                pop_element();
              } else if (child.type === "formula") {
                $$renderer2.push("<!--[1-->");
                $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
                push_element($$renderer2, "span", 176, 20);
                $$renderer2.push(`計算式#${escape_html(child.formulaId)} ${escape_html(child.formulaComparator)} <em>`);
                push_element($$renderer2, "em", 176, 92);
                $$renderer2.push(`${escape_html(child.formulaValue ?? "")}</em>`);
                pop_element();
                $$renderer2.push(`</span>`);
                pop_element();
              } else if (child.type === "rule_set") {
                $$renderer2.push("<!--[2-->");
                $$renderer2.push(`<span class="cond-desc svelte-1coarty">`);
                push_element($$renderer2, "span", 178, 20);
                $$renderer2.push(`区分参照: ${escape_html(data.otherRuleSets.find((r) => r.id === child.refRuleSetId)?.name ?? `#${child.refRuleSetId}`)}</span>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> <form method="POST" action="?/deleteCondition" class="del-form svelte-1coarty">`);
              push_element($$renderer2, "form", 180, 18);
              $$renderer2.push(`<input type="hidden" name="id"${attr("value", child.id)}/>`);
              push_element($$renderer2, "input", 181, 20);
              pop_element();
              $$renderer2.push(` <button class="btn-link danger svelte-1coarty" type="submit">`);
              push_element($$renderer2, "button", 182, 20);
              $$renderer2.push(`削除</button>`);
              pop_element();
              $$renderer2.push(`</form>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-xzHOLb-W.js.map

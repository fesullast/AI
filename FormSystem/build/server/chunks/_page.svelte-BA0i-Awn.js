import { an as escape_html, at as ensure_array_like, av as attr_class, au as attr, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/formulas/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let editing = null;
      const categories = derived(() => [...new Set(data.formulas.map((f) => f.category ?? "汎用"))]);
      let testingId = null;
      let testValuesJson = "{}";
      let testExpr = "";
      let testParamMode = false;
      let testActiveSig = null;
      function parseFuncSigs(body) {
        const seen = /* @__PURE__ */ new Set();
        const result = [];
        const patterns = [
          /function\s+(\w+)\s*\(([^)]*)\)/g,
          /(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s+)?(?:function\s*)?\(([^)]*)\)\s*(?:=>)?/g,
          /(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s+)?(\w+)\s*=>/g
        ];
        for (const re of patterns) {
          let m;
          while ((m = re.exec(body)) !== null) {
            if (!seen.has(m[1])) {
              seen.add(m[1]);
              result.push({ name: m[1], params: m[2]?.trim() ?? "" });
            }
          }
        }
        return result;
      }
      $$renderer2.push(`<div class="page svelte-fjfcvl">`);
      push_element($$renderer2, "div", 180, 0);
      $$renderer2.push(`<a href="/data-management" class="back-link">`);
      push_element($$renderer2, "a", 181, 2);
      $$renderer2.push(`← データ管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-fjfcvl">`);
      push_element($$renderer2, "header", 182, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 183, 4);
      $$renderer2.push(`<h1 class="page-title svelte-fjfcvl">`);
      push_element($$renderer2, "h1", 184, 6);
      $$renderer2.push(`𝑓 計算式ライブラリ</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-fjfcvl">`);
      push_element($$renderer2, "p", 185, 6);
      $$renderer2.push(`フォームのJS式で利用できる共通関数を管理します。登録した関数は式評価時に自動的に利用可能になります。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="header-btns svelte-fjfcvl">`);
      push_element($$renderer2, "div", 187, 4);
      $$renderer2.push(`<button type="button" class="btn-help svelte-fjfcvl">`);
      push_element($$renderer2, "button", 188, 6);
      $$renderer2.push(`${escape_html("? 組み込み関数ヘルプ")}</button>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="btn-primary svelte-fjfcvl">`);
      push_element($$renderer2, "button", 191, 6);
      $$renderer2.push(`＋ 計算式を追加</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="success-banner svelte-fjfcvl">`);
        push_element($$renderer2, "div", 198, 4);
        $$renderer2.push(`保存しました ✓</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="error-banner svelte-fjfcvl">`);
        push_element($$renderer2, "div", 201, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.formulas.length === 0 && true) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-fjfcvl">`);
        push_element($$renderer2, "div", 278, 4);
        $$renderer2.push(`<p>`);
        push_element($$renderer2, "p", 279, 6);
        $$renderer2.push(`計算式が登録されていません。「＋ 計算式を追加」から登録してください。</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(categories());
        for (let $$index_6 = 0, $$length = each_array_3.length; $$index_6 < $$length; $$index_6++) {
          let cat = each_array_3[$$index_6];
          const items = data.formulas.filter((f) => (f.category ?? "汎用") === cat);
          if (items.length > 0) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="group svelte-fjfcvl">`);
            push_element($$renderer2, "div", 285, 8);
            $$renderer2.push(`<h2 class="group-title svelte-fjfcvl">`);
            push_element($$renderer2, "h2", 286, 10);
            $$renderer2.push(`${escape_html(cat)}</h2>`);
            pop_element();
            $$renderer2.push(` <div class="formula-grid svelte-fjfcvl">`);
            push_element($$renderer2, "div", 287, 10);
            $$renderer2.push(`<!--[-->`);
            const each_array_4 = ensure_array_like(items);
            for (let $$index_5 = 0, $$length2 = each_array_4.length; $$index_5 < $$length2; $$index_5++) {
              let formula = each_array_4[$$index_5];
              $$renderer2.push(`<div${attr_class("formula-card svelte-fjfcvl", void 0, { "disabled": !formula.isEnabled })}>`);
              push_element($$renderer2, "div", 289, 14);
              if (editing?.id === formula.id) {
                $$renderer2.push("<!--[0-->");
                $$renderer2.push(`<form method="POST" action="?/update">`);
                push_element($$renderer2, "form", 292, 18);
                $$renderer2.push(`<input type="hidden" name="id"${attr("value", formula.id)}/>`);
                push_element($$renderer2, "input", 296, 20);
                pop_element();
                $$renderer2.push(` <input type="hidden" name="isEnabled"${attr("value", editing.isEnabled ? "true" : "false")}/>`);
                push_element($$renderer2, "input", 297, 20);
                pop_element();
                $$renderer2.push(` <div class="form-row svelte-fjfcvl">`);
                push_element($$renderer2, "div", 298, 20);
                $$renderer2.push(`<div class="field-ro svelte-fjfcvl">`);
                push_element($$renderer2, "div", 299, 22);
                $$renderer2.push(`<span class="svelte-fjfcvl">`);
                push_element($$renderer2, "span", 299, 44);
                $$renderer2.push(`関数名</span>`);
                pop_element();
                $$renderer2.push(`<strong class="svelte-fjfcvl">`);
                push_element($$renderer2, "strong", 299, 60);
                $$renderer2.push(`${escape_html(formula.name)}</strong>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(` <label class="field svelte-fjfcvl">`);
                push_element($$renderer2, "label", 300, 22);
                $$renderer2.push(`<span class="svelte-fjfcvl">`);
                push_element($$renderer2, "span", 301, 24);
                $$renderer2.push(`カテゴリ</span>`);
                pop_element();
                $$renderer2.push(` <input type="text" name="category"${attr("value", editing.category ?? "汎用")} list="cat-list" class="svelte-fjfcvl"/>`);
                push_element($$renderer2, "input", 302, 24);
                pop_element();
                $$renderer2.push(`</label>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(` <label class="field svelte-fjfcvl">`);
                push_element($$renderer2, "label", 306, 20);
                $$renderer2.push(`<span class="svelte-fjfcvl">`);
                push_element($$renderer2, "span", 307, 22);
                $$renderer2.push(`説明</span>`);
                pop_element();
                $$renderer2.push(` <input type="text" name="description"${attr("value", editing.description ?? "")} class="svelte-fjfcvl"/>`);
                push_element($$renderer2, "input", 308, 22);
                pop_element();
                $$renderer2.push(`</label>`);
                pop_element();
                $$renderer2.push(` <label class="field svelte-fjfcvl">`);
                push_element($$renderer2, "label", 311, 20);
                $$renderer2.push(`<span class="svelte-fjfcvl">`);
                push_element($$renderer2, "span", 312, 22);
                $$renderer2.push(`関数本体</span>`);
                pop_element();
                $$renderer2.push(` <textarea name="body"${attr("rows", 10)}${attr("spellcheck", false)} class="svelte-fjfcvl">`);
                push_element($$renderer2, "textarea", 313, 22);
                const $$body_1 = escape_html(editing.body);
                if ($$body_1) {
                  $$renderer2.push(`${$$body_1}`);
                }
                $$renderer2.push(`</textarea>`);
                pop_element();
                $$renderer2.push(`</label>`);
                pop_element();
                $$renderer2.push(` <div class="form-actions svelte-fjfcvl">`);
                push_element($$renderer2, "div", 317, 20);
                $$renderer2.push(`<label class="field-inline svelte-fjfcvl">`);
                push_element($$renderer2, "label", 318, 22);
                $$renderer2.push(`<input type="checkbox"${attr("checked", editing.isEnabled, true)}/>`);
                push_element($$renderer2, "input", 319, 24);
                pop_element();
                $$renderer2.push(` <span>`);
                push_element($$renderer2, "span", 322, 24);
                $$renderer2.push(`有効</span>`);
                pop_element();
                $$renderer2.push(`</label>`);
                pop_element();
                $$renderer2.push(` <button type="button" class="btn-cancel svelte-fjfcvl">`);
                push_element($$renderer2, "button", 324, 22);
                $$renderer2.push(`キャンセル</button>`);
                pop_element();
                $$renderer2.push(` <button type="submit" class="btn-primary svelte-fjfcvl">`);
                push_element($$renderer2, "button", 325, 22);
                $$renderer2.push(`保存</button>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(`</form>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
                $$renderer2.push(`<div class="formula-header svelte-fjfcvl">`);
                push_element($$renderer2, "div", 330, 18);
                $$renderer2.push(`<div>`);
                push_element($$renderer2, "div", 331, 20);
                $$renderer2.push(`<span class="formula-name svelte-fjfcvl">`);
                push_element($$renderer2, "span", 332, 22);
                $$renderer2.push(`${escape_html(formula.name)}</span>`);
                pop_element();
                $$renderer2.push(` `);
                if (!formula.isEnabled) {
                  $$renderer2.push("<!--[0-->");
                  $$renderer2.push(`<span class="badge-disabled svelte-fjfcvl">`);
                  push_element($$renderer2, "span", 333, 46);
                  $$renderer2.push(`無効</span>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--></div>`);
                pop_element();
                $$renderer2.push(` <div class="formula-actions svelte-fjfcvl">`);
                push_element($$renderer2, "div", 335, 20);
                $$renderer2.push(`<button type="button" class="btn-icon svelte-fjfcvl" title="テスト実行">`);
                push_element($$renderer2, "button", 336, 22);
                $$renderer2.push(`▶</button>`);
                pop_element();
                $$renderer2.push(` <button type="button" class="btn-icon svelte-fjfcvl" title="編集">`);
                push_element($$renderer2, "button", 338, 22);
                $$renderer2.push(`✏️</button>`);
                pop_element();
                $$renderer2.push(` <form method="POST" action="?/delete">`);
                push_element($$renderer2, "form", 339, 22);
                $$renderer2.push(`<input type="hidden" name="id"${attr("value", formula.id)}/>`);
                push_element($$renderer2, "input", 340, 24);
                pop_element();
                $$renderer2.push(` <button type="submit" class="btn-icon danger svelte-fjfcvl" title="削除">`);
                push_element($$renderer2, "button", 341, 24);
                $$renderer2.push(`🗑</button>`);
                pop_element();
                $$renderer2.push(`</form>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(` `);
                if (formula.description) {
                  $$renderer2.push("<!--[0-->");
                  $$renderer2.push(`<p class="formula-desc svelte-fjfcvl">`);
                  push_element($$renderer2, "p", 348, 20);
                  $$renderer2.push(`${escape_html(formula.description)}</p>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--> <pre class="formula-code svelte-fjfcvl">`);
                push_element($$renderer2, "pre", 350, 18);
                $$renderer2.push(`${escape_html(formula.body)}</pre>`);
                pop_element();
                $$renderer2.push(` <div class="formula-meta svelte-fjfcvl">`);
                push_element($$renderer2, "div", 351, 18);
                $$renderer2.push(`<span>`);
                push_element($$renderer2, "span", 352, 20);
                $$renderer2.push(`更新: ${escape_html(new Date(formula.updatedAt).toLocaleDateString("ja"))}</span>`);
                pop_element();
                $$renderer2.push(`</div>`);
                pop_element();
                $$renderer2.push(` `);
                if (testingId === formula.id) {
                  $$renderer2.push("<!--[0-->");
                  const sigs = parseFuncSigs(formula.body);
                  $$renderer2.push(`<div class="test-panel svelte-fjfcvl">`);
                  push_element($$renderer2, "div", 357, 20);
                  $$renderer2.push(`<h4 class="test-title svelte-fjfcvl">`);
                  push_element($$renderer2, "h4", 358, 22);
                  $$renderer2.push(`▶ テスト実行</h4>`);
                  pop_element();
                  $$renderer2.push(` `);
                  if (sigs.length > 0) {
                    $$renderer2.push("<!--[0-->");
                    $$renderer2.push(`<div class="func-chips-wrap svelte-fjfcvl">`);
                    push_element($$renderer2, "div", 362, 24);
                    $$renderer2.push(`<span class="func-chips-label svelte-fjfcvl">`);
                    push_element($$renderer2, "span", 363, 26);
                    $$renderer2.push(`利用可能な関数（クリックで値を入力）</span>`);
                    pop_element();
                    $$renderer2.push(` <div class="func-chips svelte-fjfcvl">`);
                    push_element($$renderer2, "div", 364, 26);
                    $$renderer2.push(`<!--[-->`);
                    const each_array_5 = ensure_array_like(sigs);
                    for (let $$index_3 = 0, $$length3 = each_array_5.length; $$index_3 < $$length3; $$index_3++) {
                      let sig = each_array_5[$$index_3];
                      $$renderer2.push(`<button type="button"${attr_class("func-chip svelte-fjfcvl", void 0, {
                        "chip-active": testActiveSig?.name === sig.name && testParamMode
                      })} title="クリックでパラメータ入力モードに切替">`);
                      push_element($$renderer2, "button", 366, 30);
                      $$renderer2.push(`<span class="chip-name svelte-fjfcvl">`);
                      push_element($$renderer2, "span", 370, 32);
                      $$renderer2.push(`${escape_html(sig.name)}</span>`);
                      pop_element();
                      $$renderer2.push(`<span class="chip-params svelte-fjfcvl">`);
                      push_element($$renderer2, "span", 371, 35);
                      $$renderer2.push(`(${escape_html(sig.params)})</span>`);
                      pop_element();
                      $$renderer2.push(`</button>`);
                      pop_element();
                    }
                    $$renderer2.push(`<!--]--></div>`);
                    pop_element();
                    $$renderer2.push(`</div>`);
                    pop_element();
                  } else {
                    $$renderer2.push("<!--[-1-->");
                  }
                  $$renderer2.push(`<!--]--> `);
                  {
                    $$renderer2.push("<!--[-1-->");
                    $$renderer2.push(`<label class="field svelte-fjfcvl">`);
                    push_element($$renderer2, "label", 404, 24);
                    $$renderer2.push(`<span class="svelte-fjfcvl">`);
                    push_element($$renderer2, "span", 405, 26);
                    $$renderer2.push(`values（JSON）</span>`);
                    pop_element();
                    $$renderer2.push(` <textarea class="test-json svelte-fjfcvl"${attr("rows", 3)}${attr("spellcheck", false)} placeholder="{&quot;fieldName&quot;: &quot;value&quot;, &quot;qty&quot;: 10}">`);
                    push_element($$renderer2, "textarea", 406, 26);
                    const $$body_2 = escape_html(testValuesJson);
                    if ($$body_2) {
                      $$renderer2.push(`${$$body_2}`);
                    }
                    $$renderer2.push(`</textarea>`);
                    pop_element();
                    $$renderer2.push(` <small class="svelte-fjfcvl">`);
                    push_element($$renderer2, "small", 409, 26);
                    $$renderer2.push(`フィールド値を JSON で指定します。例: {"qty": 10, "price": 200}</small>`);
                    pop_element();
                    $$renderer2.push(`</label>`);
                    pop_element();
                    $$renderer2.push(` <label class="field svelte-fjfcvl">`);
                    push_element($$renderer2, "label", 411, 24);
                    $$renderer2.push(`<span class="svelte-fjfcvl">`);
                    push_element($$renderer2, "span", 412, 26);
                    $$renderer2.push(`評価する式</span>`);
                    pop_element();
                    $$renderer2.push(` <input type="text"${attr("spellcheck", false)}${attr("value", testExpr)} placeholder="例: calcTax(Number(values[&quot;price&quot;]))" class="svelte-fjfcvl"/>`);
                    push_element($$renderer2, "input", 413, 26);
                    pop_element();
                    $$renderer2.push(` <small class="svelte-fjfcvl">`);
                    push_element($$renderer2, "small", 416, 26);
                    $$renderer2.push(`引数に直接値を入れるか、<code>`);
                    push_element($$renderer2, "code", 416, 45);
                    $$renderer2.push(`values["キー"]</code>`);
                    pop_element();
                    $$renderer2.push(` でフィールド値を参照できます。</small>`);
                    pop_element();
                    $$renderer2.push(`</label>`);
                    pop_element();
                    $$renderer2.push(` <div class="test-actions svelte-fjfcvl">`);
                    push_element($$renderer2, "div", 418, 24);
                    $$renderer2.push(`<button type="button" class="btn-cancel svelte-fjfcvl">`);
                    push_element($$renderer2, "button", 419, 26);
                    $$renderer2.push(`閉じる</button>`);
                    pop_element();
                    $$renderer2.push(` <button type="button" class="btn-run svelte-fjfcvl">`);
                    push_element($$renderer2, "button", 421, 26);
                    $$renderer2.push(`実行</button>`);
                    pop_element();
                    $$renderer2.push(`</div>`);
                    pop_element();
                  }
                  $$renderer2.push(`<!--]--> `);
                  {
                    $$renderer2.push("<!--[-1-->");
                  }
                  $$renderer2.push(`<!--]--></div>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]-->`);
              }
              $$renderer2.push(`<!--]--></div>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-BA0i-Awn.js.map

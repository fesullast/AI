import { am as derived, aC as head, an as escape_html, au as attr, az as attr_style, av as attr_class, ay as stringify, at as ensure_array_like } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { D as DynamicForm } from './DynamicForm-CSjAw1b6.js';
import { e as defaultSubmitLabel, f as formMaxWidthCss, s as sortedFields, i as isDisplayOnlyField } from './form2-bhg5kxdo.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';
import './html-CYlEsJIe.js';

_page[FILENAME] = "src/routes/(input)/form/[formId]/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const def = derived(() => data.form.definitionJson);
      const mode = derived(() => def().mode ?? "submit");
      const submitLabel = derived(() => def().submitLabel || defaultSubmitLabel(def().mode));
      const isViewOnly = derived(() => mode() === "viewonly" || mode() === "print");
      const cardMaxWidth = derived(() => formMaxWidthCss(def()));
      const cardCentered = derived(() => !cardMaxWidth() || cardMaxWidth() === "none" || (def().layout?.center ?? true));
      `fs_draft_${data.form.id}`;
      `fs_prev_${data.form.id}`;
      let values = form?.values ?? (data.draftValues ?? {});
      let submitting = false;
      let draftSaving = false;
      data.draftId ?? null;
      let skeletonVisible = def().showSkeleton ?? false;
      let confirmStep = "none";
      const showConfirm = derived(() => confirmStep !== "none");
      let dynApi = void 0;
      const inputFields = derived(() => sortedFields(def()).filter((f) => !isDisplayOnlyField(f)));
      const requiredFields = derived(() => inputFields().filter((f) => f.required));
      const filledRequired = derived(() => requiredFields().filter((f) => {
        const v = values[f.name];
        if (Array.isArray(v)) return v.length > 0;
        return v !== void 0 && v !== null && String(v).trim() !== "";
      }).length);
      const progress = derived(() => requiredFields().length === 0 ? 100 : Math.round(filledRequired() / requiredFields().length * 100));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        head("19mrm2l", $$renderer3, ($$renderer4) => {
          $$renderer4.title(($$renderer5) => {
            $$renderer5.push(`<title>${escape_html(data.form.title)}</title>`);
          });
          $$renderer4.push(`<meta property="og:title"${attr("content", def().ogpTitle || data.form.title || "")} class="svelte-19mrm2l"/>`);
          push_element($$renderer4, "meta", 130, 2);
          pop_element();
          $$renderer4.push(` `);
          if (def().ogpDescription || data.form.description) {
            $$renderer4.push("<!--[0-->");
            $$renderer4.push(`<meta name="description"${attr("content", def().ogpDescription || data.form.description || "")} class="svelte-19mrm2l"/>`);
            push_element($$renderer4, "meta", 132, 4);
            pop_element();
            $$renderer4.push(` <meta property="og:description"${attr("content", def().ogpDescription || data.form.description || "")} class="svelte-19mrm2l"/>`);
            push_element($$renderer4, "meta", 133, 4);
            pop_element();
          } else {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (def().ogpImage) {
            $$renderer4.push("<!--[0-->");
            $$renderer4.push(`<meta property="og:image"${attr("content", def().ogpImage)} class="svelte-19mrm2l"/>`);
            push_element($$renderer4, "meta", 136, 4);
            pop_element();
            $$renderer4.push(` <meta name="twitter:card" content="summary_large_image" class="svelte-19mrm2l"/>`);
            push_element($$renderer4, "meta", 137, 4);
            pop_element();
            $$renderer4.push(` <meta name="twitter:image"${attr("content", def().ogpImage)} class="svelte-19mrm2l"/>`);
            push_element($$renderer4, "meta", 138, 4);
            pop_element();
          } else {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]--> <meta property="og:type" content="website" class="svelte-19mrm2l"/>`);
          push_element($$renderer4, "meta", 140, 2);
          pop_element();
        });
        $$renderer3.push(`<div class="page svelte-19mrm2l"${attr_style("", {
          background: def().bgColor ? `${def().bgColor}22` : void 0,
          "justify-content": cardCentered() ? void 0 : "flex-start"
        })}>`);
        push_element($$renderer3, "div", 143, 0);
        $$renderer3.push(`<div class="card svelte-19mrm2l"${attr_style("", { "max-width": cardMaxWidth() })}>`);
        push_element($$renderer3, "div", 145, 2);
        $$renderer3.push(`<h1 class="form-title svelte-19mrm2l">`);
        push_element($$renderer3, "h1", 146, 4);
        $$renderer3.push(`${escape_html(data.form.title)}</h1>`);
        pop_element();
        $$renderer3.push(` `);
        if (data.form.description) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<p class="form-desc svelte-19mrm2l">`);
          push_element($$renderer3, "p", 148, 6);
          $$renderer3.push(`${escape_html(data.form.description)}</p>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (def().isAnonymous) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="anonymous-notice svelte-19mrm2l">`);
          push_element($$renderer3, "div", 152, 6);
          $$renderer3.push(`🔒 このフォームは匿名で送信されます。送信者情報は記録されません。</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (!isViewOnly() && requiredFields().length > 0 && def().showProgressBar !== false) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="progress-wrap svelte-19mrm2l">`);
          push_element($$renderer3, "div", 156, 6);
          $$renderer3.push(`<div${attr_class("progress-bar svelte-19mrm2l", void 0, { "complete": progress() === 100 })}${attr_style("", {
            width: `${stringify(progress())}%`,
            background: def().primaryColor || void 0
          })}>`);
          push_element($$renderer3, "div", 157, 8);
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <span class="progress-label svelte-19mrm2l">`);
          push_element($$renderer3, "span", 159, 8);
          if (def().showProgressPercent) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`${escape_html(progress())}%`);
          } else {
            $$renderer3.push("<!--[-1-->");
            $$renderer3.push(`必須 ${escape_html(filledRequired())}/${escape_html(requiredFields().length)}`);
          }
          $$renderer3.push(`<!--]--> `);
          {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (!isViewOnly() && def().showRequiredList && requiredFields().length > 0) {
          $$renderer3.push("<!--[0-->");
          const unfilledRequired = requiredFields().filter((f) => {
            const v = values[f.name];
            if (Array.isArray(v)) return v.length === 0;
            return v === void 0 || v === null || String(v).trim() === "";
          });
          if (unfilledRequired.length > 0) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<div class="required-list svelte-19mrm2l">`);
            push_element($$renderer3, "div", 178, 8);
            $$renderer3.push(`<p class="required-list-title svelte-19mrm2l">`);
            push_element($$renderer3, "p", 179, 10);
            $$renderer3.push(`⚠ 未入力の必須項目</p>`);
            pop_element();
            $$renderer3.push(` <ul class="svelte-19mrm2l">`);
            push_element($$renderer3, "ul", 180, 10);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(unfilledRequired);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let f = each_array[$$index];
              $$renderer3.push(`<li class="svelte-19mrm2l">`);
              push_element($$renderer3, "li", 182, 14);
              $$renderer3.push(`${escape_html(f.label)}</li>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></ul>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (skeletonVisible) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="skeleton-wrap svelte-19mrm2l">`);
          push_element($$renderer3, "div", 191, 6);
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like([1, 2, 3]);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            each_array_1[$$index_1];
            $$renderer3.push(`<div class="skeleton-field svelte-19mrm2l">`);
            push_element($$renderer3, "div", 193, 10);
            $$renderer3.push(`<div class="skeleton-label svelte-19mrm2l">`);
            push_element($$renderer3, "div", 194, 12);
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div class="skeleton-input svelte-19mrm2l">`);
            push_element($$renderer3, "div", 195, 12);
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (isViewOnly()) {
          $$renderer3.push("<!--[0-->");
          if (mode() === "print") {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<div class="viewonly-badge no-print svelte-19mrm2l">`);
            push_element($$renderer3, "div", 204, 8);
            $$renderer3.push(`🖨 印刷モード</div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
            $$renderer3.push(`<div class="viewonly-badge svelte-19mrm2l">`);
            push_element($$renderer3, "div", 206, 8);
            $$renderer3.push(`👁 表示専用</div>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--> `);
          DynamicForm($$renderer3, {
            definition: def(),
            errors: {},
            formId: data.form.id,
            serverCondRequired: data.serverCondRequired,
            dbGridData: data.dbGridData,
            conversionSets: data.conversionSets,
            userRole: data.user?.role ?? "input",
            userName: data.user?.username ?? "",
            loggedIn: !!data.user,
            get values() {
              return values;
            },
            set values($$value) {
              values = $$value;
              $$settled = false;
            }
          });
          $$renderer3.push(`<!---->`);
        } else {
          $$renderer3.push("<!--[-1-->");
          if (form?.errors && Object.keys(form.errors).length > 0) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<div class="error-banner svelte-19mrm2l" role="alert">`);
            push_element($$renderer3, "div", 223, 8);
            if (form.errors._form) {
              $$renderer3.push("<!--[0-->");
              $$renderer3.push(`${escape_html(form.errors._form)}`);
            } else {
              $$renderer3.push("<!--[-1-->");
              $$renderer3.push(`入力内容を確認してください`);
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> <form method="POST" action="?/submit" class="svelte-19mrm2l">`);
          push_element($$renderer3, "form", 232, 6);
          DynamicForm($$renderer3, {
            definition: def(),
            errors: form?.errors ?? {},
            formId: data.form.id,
            serverCondRequired: data.serverCondRequired,
            dbGridData: data.dbGridData,
            conversionSets: data.conversionSets,
            userRole: data.user?.role ?? "input",
            userName: data.user?.username ?? "",
            loggedIn: !!data.user,
            prefillValues: data.prefillValues ?? void 0,
            get values() {
              return values;
            },
            set values($$value) {
              values = $$value;
              $$settled = false;
            },
            get api() {
              return dynApi;
            },
            set api($$value) {
              dynApi = $$value;
              $$settled = false;
            }
          });
          $$renderer3.push(`<!----> <!--[-->`);
          const each_array_2 = ensure_array_like(data.fields);
          for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
            let field = each_array_2[$$index_3];
            if (field.type === "checkbox") {
              $$renderer3.push("<!--[0-->");
              $$renderer3.push(`<!--[-->`);
              const each_array_3 = ensure_array_like(Array.isArray(values[field.name]) ? values[field.name] : []);
              for (let $$index_2 = 0, $$length2 = each_array_3.length; $$index_2 < $$length2; $$index_2++) {
                let opt = each_array_3[$$index_2];
                $$renderer3.push(`<input type="hidden"${attr("name", field.name)}${attr("value", opt)} class="svelte-19mrm2l"/>`);
                push_element($$renderer3, "input", 269, 14);
                pop_element();
              }
              $$renderer3.push(`<!--]-->`);
            } else if (values[field.name] !== void 0 && values[field.name] !== "") {
              $$renderer3.push("<!--[1-->");
              $$renderer3.push(`<input type="hidden"${attr("name", field.name)}${attr("value", String(values[field.name] ?? ""))} class="svelte-19mrm2l"/>`);
              push_element($$renderer3, "input", 272, 12);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]--> `);
          if (data.draftId) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<input type="hidden" name="_draftId"${attr("value", data.draftId)} class="svelte-19mrm2l"/>`);
            push_element($$renderer3, "input", 276, 10);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> <div class="submit-row svelte-19mrm2l">`);
          push_element($$renderer3, "div", 279, 8);
          if (def().confirmBeforeSubmit) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<button type="button"${attr_class("btn-submit svelte-19mrm2l", void 0, { "register": mode() === "register" })}${attr("disabled", submitting, true)}>`);
            push_element($$renderer3, "button", 281, 12);
            $$renderer3.push(`${escape_html(submitLabel())}</button>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
            $$renderer3.push(`<button type="submit"${attr_class("btn-submit svelte-19mrm2l", void 0, { "register": mode() === "register" })}${attr("disabled", submitting, true)}>`);
            push_element($$renderer3, "button", 290, 12);
            {
              $$renderer3.push("<!--[-1-->");
              $$renderer3.push(`${escape_html(submitLabel())}`);
            }
            $$renderer3.push(`<!--]--></button>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--> <button type="submit" formaction="?/saveDraft" class="btn-draft svelte-19mrm2l"${attr("disabled", draftSaving, true)}>`);
          push_element($$renderer3, "button", 298, 10);
          $$renderer3.push(`${escape_html("下書き保存")}</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` `);
          if (showConfirm()) {
            $$renderer3.push("<!--[0-->");
            $$renderer3.push(`<div class="confirm-overlay svelte-19mrm2l">`);
            push_element($$renderer3, "div", 313, 10);
            $$renderer3.push(`<div class="confirm-dialog svelte-19mrm2l">`);
            push_element($$renderer3, "div", 314, 12);
            {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></form>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        if (!isViewOnly() && def().fabSubmit && !submitting) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="fab-wrap svelte-19mrm2l">`);
          push_element($$renderer3, "div", 360, 2);
          $$renderer3.push(`<button${attr_class("fab-btn svelte-19mrm2l", void 0, { "register": mode() === "register" })}${attr_style("", { background: def().primaryColor || void 0 })}>`);
          push_element($$renderer3, "button", 361, 4);
          $$renderer3.push(`✉ ${escape_html(submitLabel())}</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]-->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-Ey6XUxOg.js.map

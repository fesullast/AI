import { an as escape_html, at as ensure_array_like, au as attr, av as attr_class, am as derived, aw as store_get, ax as unsubscribe_stores } from './index2-BKG4lILL.js';
import { p as page } from './stores-NUB7vzEC.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_layout[FILENAME] = "src/routes/(admin)/+layout.svelte";
function _layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      var $$store_subs;
      let { data, children } = $$props;
      const allNavItems = [
        {
          href: "/dashboard",
          icon: "⊞",
          label: "ダッシュボード",
          perm: "forms.view",
          group: "main"
        },
        {
          href: "/forms",
          icon: "📋",
          label: "フォーム管理",
          perm: "forms.view",
          group: "main"
        },
        {
          href: "/teams",
          icon: "👥",
          label: "チーム管理",
          perm: "admin.*",
          group: "main"
        },
        {
          href: "/tables",
          icon: "🗄",
          label: "テーブル管理",
          perm: "tables.view",
          group: "data"
        },
        {
          href: "/data-management",
          icon: "🗂️",
          label: "データ管理",
          perm: "admin.*",
          group: "data"
        },
        {
          href: "/users",
          icon: "👤",
          label: "ユーザー管理",
          perm: "users.view",
          group: "system"
        },
        {
          href: "/monitoring",
          icon: "📡",
          label: "監視管理",
          perm: "admin.*",
          group: "system"
        },
        {
          href: "/compliance",
          icon: "📋",
          label: "法令対応",
          perm: "admin.*",
          group: "system"
        },
        {
          href: "/settings",
          icon: "⚙️",
          label: "システム設定",
          perm: "admin.*",
          group: "system"
        }
      ];
      const perms = derived(() => data.userPerms ?? []);
      const isGuest = derived(() => data.publicReadOnly === true);
      const navItems = derived(() => isGuest() ? allNavItems.filter((i) => i.href === "/forms") : data.user.role === "admin" ? allNavItems : allNavItems.filter((i) => perms().includes(i.perm) || perms().includes("admin.*")));
      const mainItems = derived(() => navItems().filter((i) => i.group === "main"));
      const dataItems = derived(() => navItems().filter((i) => i.group === "data"));
      const systemItems = derived(() => navItems().filter((i) => i.group === "system"));
      function isActive(href) {
        return store_get($$store_subs ??= {}, "$page", page).url.pathname.startsWith(href);
      }
      let lang = "ja";
      const i18n = {
        ja: {
          main: "メイン",
          data: "データ",
          system: "システム",
          help: "ヘルプ",
          manual: "操作説明書",
          manualUser: "エンドユーザ向け説明書",
          manualAdmin: "管理者向け説明書",
          guestRole: "閲覧のみ",
          logout: "ログアウト",
          login: "ログイン",
          "ダッシュボード": "ダッシュボード",
          "フォーム管理": "フォーム管理",
          "チーム管理": "チーム管理",
          "テーブル管理": "テーブル管理",
          "データ管理": "データ管理",
          "ユーザー管理": "ユーザー管理",
          "監視管理": "監視管理",
          "法令対応": "法令対応",
          "システム設定": "システム設定"
        },
        en: {
          main: "Main",
          data: "Data",
          system: "System",
          help: "Help",
          manual: "User Manual",
          manualUser: "End User Manual",
          manualAdmin: "Admin Manual",
          guestRole: "Read-only",
          logout: "Logout",
          login: "Login",
          "ダッシュボード": "Dashboard",
          "フォーム管理": "Forms",
          "チーム管理": "Teams",
          "テーブル管理": "Tables",
          "データ管理": "Data Management",
          "ユーザー管理": "Users",
          "監視管理": "Monitoring",
          "法令対応": "Compliance",
          "システム設定": "System Settings"
        }
      };
      const t = derived(() => i18n[lang]);
      $$renderer2.push(`<div class="shell svelte-we7dkw">`);
      push_element($$renderer2, "div", 112, 0);
      $$renderer2.push(`<aside class="sidebar svelte-we7dkw">`);
      push_element($$renderer2, "aside", 114, 2);
      $$renderer2.push(`<div class="sidebar-header svelte-we7dkw">`);
      push_element($$renderer2, "div", 115, 4);
      if (data.hasFavicon) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<img src="/favicon" alt="logo" class="logo-img svelte-we7dkw"/>`);
        push_element($$renderer2, "img", 117, 8);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="logo-mark svelte-we7dkw">`);
        push_element($$renderer2, "div", 119, 8);
        $$renderer2.push(`F</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <span class="logo-text svelte-we7dkw">`);
      push_element($$renderer2, "span", 121, 6);
      $$renderer2.push(`FormSystem</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <nav class="nav svelte-we7dkw">`);
      push_element($$renderer2, "nav", 124, 4);
      if (mainItems().length) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="nav-group-label svelte-we7dkw">`);
        push_element($$renderer2, "p", 126, 8);
        $$renderer2.push(`${escape_html(t().main)}</p>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array = ensure_array_like(mainItems());
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let item = each_array[$$index];
          $$renderer2.push(`<a${attr("href", item.href)}${attr_class("nav-item svelte-we7dkw", void 0, { "active": isActive(item.href) })}>`);
          push_element($$renderer2, "a", 128, 10);
          $$renderer2.push(`<span class="nav-icon svelte-we7dkw">`);
          push_element($$renderer2, "span", 129, 12);
          $$renderer2.push(`${escape_html(item.icon)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="nav-label svelte-we7dkw">`);
          push_element($$renderer2, "span", 130, 12);
          $$renderer2.push(`${escape_html(t()[item.label] ?? item.label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (isActive(item.href)) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="nav-indicator svelte-we7dkw">`);
            push_element($$renderer2, "span", 131, 37);
            $$renderer2.push(`</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (dataItems().length) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="nav-group-label svelte-we7dkw">`);
        push_element($$renderer2, "p", 137, 8);
        $$renderer2.push(`${escape_html(t().data)}</p>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_1 = ensure_array_like(dataItems());
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let item = each_array_1[$$index_1];
          $$renderer2.push(`<a${attr("href", item.href)}${attr_class("nav-item svelte-we7dkw", void 0, { "active": isActive(item.href) })}>`);
          push_element($$renderer2, "a", 139, 10);
          $$renderer2.push(`<span class="nav-icon svelte-we7dkw">`);
          push_element($$renderer2, "span", 140, 12);
          $$renderer2.push(`${escape_html(item.icon)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="nav-label svelte-we7dkw">`);
          push_element($$renderer2, "span", 141, 12);
          $$renderer2.push(`${escape_html(t()[item.label] ?? item.label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (isActive(item.href)) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="nav-indicator svelte-we7dkw">`);
            push_element($$renderer2, "span", 142, 37);
            $$renderer2.push(`</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (systemItems().length) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="nav-group-label svelte-we7dkw">`);
        push_element($$renderer2, "p", 148, 8);
        $$renderer2.push(`${escape_html(t().system)}</p>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_2 = ensure_array_like(systemItems());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let item = each_array_2[$$index_2];
          $$renderer2.push(`<a${attr("href", item.href)}${attr_class("nav-item svelte-we7dkw", void 0, { "active": isActive(item.href) })}>`);
          push_element($$renderer2, "a", 150, 10);
          $$renderer2.push(`<span class="nav-icon svelte-we7dkw">`);
          push_element($$renderer2, "span", 151, 12);
          $$renderer2.push(`${escape_html(item.icon)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="nav-label svelte-we7dkw">`);
          push_element($$renderer2, "span", 152, 12);
          $$renderer2.push(`${escape_html(t()[item.label] ?? item.label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (isActive(item.href)) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="nav-indicator svelte-we7dkw">`);
            push_element($$renderer2, "span", 153, 37);
            $$renderer2.push(`</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="nav-help-section svelte-we7dkw">`);
        push_element($$renderer2, "div", 160, 8);
        $$renderer2.push(`<p class="nav-group-label svelte-we7dkw">`);
        push_element($$renderer2, "p", 161, 10);
        $$renderer2.push(`${escape_html(t().help)}</p>`);
        pop_element();
        $$renderer2.push(` <a href="/api/docs/エンドユーザ向け操作説明書.docx" download="エンドユーザ向け操作説明書.docx" class="nav-item nav-download svelte-we7dkw">`);
        push_element($$renderer2, "a", 162, 10);
        $$renderer2.push(`<span class="nav-icon svelte-we7dkw">`);
        push_element($$renderer2, "span", 163, 12);
        $$renderer2.push(`📖</span>`);
        pop_element();
        $$renderer2.push(` <span class="nav-label svelte-we7dkw">`);
        push_element($$renderer2, "span", 164, 12);
        $$renderer2.push(`${escape_html(t().manualUser)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="nav-dl-badge svelte-we7dkw">`);
        push_element($$renderer2, "span", 165, 12);
        $$renderer2.push(`DL</span>`);
        pop_element();
        $$renderer2.push(`</a>`);
        pop_element();
        $$renderer2.push(` <a href="/api/docs/管理者向け操作説明書.docx" download="管理者向け操作説明書.docx" class="nav-item nav-download svelte-we7dkw">`);
        push_element($$renderer2, "a", 167, 10);
        $$renderer2.push(`<span class="nav-icon svelte-we7dkw">`);
        push_element($$renderer2, "span", 168, 12);
        $$renderer2.push(`📋</span>`);
        pop_element();
        $$renderer2.push(` <span class="nav-label svelte-we7dkw">`);
        push_element($$renderer2, "span", 169, 12);
        $$renderer2.push(`${escape_html(t().manualAdmin)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="nav-dl-badge svelte-we7dkw">`);
        push_element($$renderer2, "span", 170, 12);
        $$renderer2.push(`DL</span>`);
        pop_element();
        $$renderer2.push(`</a>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></nav>`);
      pop_element();
      $$renderer2.push(` <div class="sidebar-footer svelte-we7dkw">`);
      push_element($$renderer2, "div", 176, 4);
      $$renderer2.push(`<div class="user-block svelte-we7dkw">`);
      push_element($$renderer2, "div", 177, 6);
      $$renderer2.push(`<div class="user-avatar svelte-we7dkw">`);
      push_element($$renderer2, "div", 178, 8);
      $$renderer2.push(`${escape_html(data.user.username?.[0]?.toUpperCase() ?? "?")}</div>`);
      pop_element();
      $$renderer2.push(` <div class="user-info svelte-we7dkw">`);
      push_element($$renderer2, "div", 179, 8);
      $$renderer2.push(`<span class="username svelte-we7dkw">`);
      push_element($$renderer2, "span", 180, 10);
      $$renderer2.push(`${escape_html(data.user.username)}</span>`);
      pop_element();
      $$renderer2.push(` <span class="userrole svelte-we7dkw">`);
      push_element($$renderer2, "span", 181, 10);
      $$renderer2.push(`${escape_html(isGuest() ? t().guestRole : data.user.role)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="footer-actions svelte-we7dkw">`);
      push_element($$renderer2, "div", 184, 6);
      $$renderer2.push(`<button class="icon-btn lang-btn svelte-we7dkw"${attr("title", "Switch to English")}>`);
      push_element($$renderer2, "button", 185, 8);
      $$renderer2.push(`${escape_html("EN")}</button>`);
      pop_element();
      $$renderer2.push(` <button class="icon-btn svelte-we7dkw"${attr("title", "Dark mode")}>`);
      push_element($$renderer2, "button", 188, 8);
      $$renderer2.push(`${escape_html("🌙")}</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (isGuest()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a href="/login" class="logout-btn svelte-we7dkw" style="text-decoration:none;text-align:center;display:inline-block;">`);
        push_element($$renderer2, "a", 192, 10);
        $$renderer2.push(`${escape_html(t().login)}</a>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<form method="POST" action="/login?/logout">`);
        push_element($$renderer2, "form", 194, 10);
        $$renderer2.push(`<button type="submit" class="logout-btn svelte-we7dkw">`);
        push_element($$renderer2, "button", 195, 12);
        $$renderer2.push(`${escape_html(t().logout)}</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
      $$renderer2.push(` <main class="main svelte-we7dkw">`);
      push_element($$renderer2, "main", 203, 2);
      children($$renderer2);
      $$renderer2.push(`<!----></main>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      if ($$store_subs) unsubscribe_stores($$store_subs);
    },
    _layout
  );
}
_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _layout as default };
//# sourceMappingURL=_layout.svelte-Dph5CkPJ.js.map

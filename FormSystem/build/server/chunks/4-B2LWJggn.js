import { r as redirect } from './index-4sqywP0I.js';
import './utils-BAX50FA_.js';

const load = async ({ locals }) => {
  if (locals.user?.role === "admin") redirect(302, "/dashboard");
  if (locals.user) redirect(302, "/form");
  redirect(302, "/login");
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 4;
const server_id = "src/routes/+page.server.ts";
const imports = [];
const stylesheets = [];
const fonts = [];

export { fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=4-B2LWJggn.js.map

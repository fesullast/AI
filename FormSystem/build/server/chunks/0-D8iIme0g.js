const load = async ({ locals }) => {
  return {
    loggedIn: locals.user !== null,
    // admin ロールは新規タブでのフォーム表示があるため sessionStorage チェックをスキップ
    isAdmin: locals.user?.role === "admin"
  };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 0;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-BDlrJbcK.js')).default;
const server_id = "src/routes/+layout.server.ts";
const imports = ["_app/immutable/nodes/0.DdjYnHII.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/DJzH-U0d.js"];
const stylesheets = ["_app/immutable/assets/0.DXwYCmo1.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=0-D8iIme0g.js.map

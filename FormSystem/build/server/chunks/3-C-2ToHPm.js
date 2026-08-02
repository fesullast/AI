import { r as redirect } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';

const load = async ({ locals, url }) => {
  if (!locals.user) {
    const m = url.pathname.match(/^\/form\/(\d+)/);
    if (m) {
      const formId = Number(m[1]);
      const row = db.select({ requireLogin: formDefinitions.requireLogin }).from(formDefinitions).where(eq(formDefinitions.id, formId)).limit(1).get();
      if (!row || row.requireLogin !== false) {
        redirect(302, `/form/${formId}/login`);
      }
    } else {
      redirect(302, "/login");
    }
  }
  return { user: locals.user };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 3;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-CL0XpHFA.js')).default;
const server_id = "src/routes/(input)/+layout.server.ts";
const imports = ["_app/immutable/nodes/3.DEUh0g8X.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/D-mFa2Pa.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/BPSQu5cl.js","_app/immutable/chunks/D3gbHNWe.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/Do_hOOgR.js","_app/immutable/chunks/CAdEkwfD.js"];
const stylesheets = ["_app/immutable/assets/3.Dig3czhU.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=3-C-2ToHPm.js.map

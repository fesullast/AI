import { r as redirect } from './index-4sqywP0I.js';
import { S as SESSION_COOKIE_NAME } from './session-DCFvufmm.js';
import './utils-BAX50FA_.js';
import 'node:crypto';
import './private-CPYbHR4b.js';

const GET = async ({ cookies, request }) => {
  cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
  const referer = request.headers.get("referer") ?? "";
  const formMatch = referer.match(/\/form\/(\d+)/);
  const dest = formMatch ? `/form/${formMatch[1]}/login` : "/login";
  redirect(302, dest);
};

export { GET };
//# sourceMappingURL=_server.ts-CQTC8M7r.js.map

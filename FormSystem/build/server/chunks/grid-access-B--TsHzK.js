import { e as error } from './index-4sqywP0I.js';
import { f as getPublishedForm, e as getForm } from './form-DeWeT82d.js';
import { c as canAccessCategory } from './role-BtHtxK6P.js';

async function resolveGridRequest(formIdRaw, fieldName, locals) {
  const formId = Number(formIdRaw);
  if (!Number.isInteger(formId) || formId <= 0) error(400, "フォームIDが不正です");
  if (!fieldName) error(400, "fieldName は必須です");
  let form = await getPublishedForm(formId);
  if (!form) {
    if (!locals.user) error(404, "フォームが見つかりません");
    form = await getForm(formId);
    if (!form) error(404, "フォームが見つかりません");
  }
  const def = form.definitionJson;
  const user = locals.user;
  const userRole = user?.role ?? "input";
  if (def.allowedRoles?.length > 0 && !def.allowedRoles.includes(userRole)) {
    error(403, "このフォームへのアクセス権限がありません");
  }
  if (form.categoryId != null) {
    const userId = user?.id ? String(user.id) : "";
    if (!canAccessCategory(form.categoryId, userId, userRole)) {
      error(403, "このフォームへのアクセス権限がありません");
    }
  }
  const field = (def.fields ?? []).find((f) => f.name === fieldName);
  if (!field || field.type !== "datagrid") error(404, "対象のデータグリッドが見つかりません");
  const src = field.formSource;
  if (!src?.formId) error(400, "このデータグリッドにはフォームデータ参照が設定されていません");
  return { formId, fieldName, src, userId: user?.id ? String(user.id) : null };
}
async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    error(400, "JSON の解析に失敗しました");
  }
}

export { resolveGridRequest as a, readJsonBody as r };
//# sourceMappingURL=grid-access-B--TsHzK.js.map

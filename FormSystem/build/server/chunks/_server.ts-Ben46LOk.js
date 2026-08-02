const POST = async ({ request }) => {
  const body = await request.json();
  const { field, value, validator, params = {} } = body;
  let valid = true;
  let message = "";
  switch (validator) {
    case "unique_in_form": {
      valid = true;
      break;
    }
    case "regex": {
      const pattern = params.pattern ?? "";
      if (pattern) {
        try {
          const re = new RegExp(pattern);
          valid = re.test(String(value ?? ""));
          if (!valid) message = params.message ?? "パターンに一致しません";
        } catch {
          valid = false;
          message = "正規表現が不正です";
        }
      }
      break;
    }
    case "range": {
      const n = Number(value);
      const min = params.min;
      const max = params.max;
      if (min !== void 0 && n < min) {
        valid = false;
        message = `${min}以上を入力してください`;
      }
      if (max !== void 0 && n > max) {
        valid = false;
        message = `${max}以下を入力してください`;
      }
      break;
    }
    case "future_date": {
      const d = new Date(String(value ?? ""));
      if (isNaN(d.getTime()) || d <= /* @__PURE__ */ new Date()) {
        valid = false;
        message = "未来の日付を入力してください";
      }
      break;
    }
    default:
      valid = true;
  }
  return new Response(JSON.stringify({ valid, message }), {
    headers: { "Content-Type": "application/json" }
  });
};

export { POST };
//# sourceMappingURL=_server.ts-Ben46LOk.js.map

function generateCsv(fields, rows) {
  const sortedFields = [...fields].sort((a, b) => a.order - b.order);
  const headerColumns = ["受付番号", "登録日時", ...sortedFields.map((f) => f.label)];
  const header = headerColumns.map(escapeCsvCell).join(",");
  const dataLines = rows.map((row) => {
    const cells = [
      String(row.id),
      row.submittedAt,
      ...sortedFields.map((field) => {
        const value = row.data[field.name];
        if (value === void 0 || value === null) return "";
        if (Array.isArray(value)) return value.join("、");
        return String(value);
      })
    ];
    return cells.map(escapeCsvCell).join(",");
  });
  return "\uFEFF" + [header, ...dataLines].join("\r\n");
}
function escapeCsvCell(value) {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
function csvResponse(csvContent, filename) {
  return new Response(csvContent, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`
    }
  });
}

export { csvResponse as c, generateCsv as g };
//# sourceMappingURL=csv-BUzvU_QM.js.map

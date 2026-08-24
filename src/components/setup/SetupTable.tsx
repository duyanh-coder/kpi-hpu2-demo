type Column = { key: string; label: string };

export default function SetupTable({
  columns,
  rows,
}: {
  columns: Column[];
  rows: Record<string, string | number>[];
}) {
  return (
    <div className="setup-table-wrap">
      <table className="setup-table">
        <thead>
          <tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={String(row.id ?? index)}>
              {columns.map((column) => (
                <td key={column.key}>{row[column.key] ?? "-"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

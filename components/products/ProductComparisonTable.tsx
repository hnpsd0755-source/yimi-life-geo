import type { ReactNode } from "react";

export function ProductComparisonTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: readonly [string, string, string];
  rows: readonly { label: ReactNode; values: readonly [ReactNode, ReactNode]; key: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <table className="w-full table-fixed text-left text-sm leading-6 wrap-break-word">
        <caption className="sr-only">{title}</caption>
        <thead className="bg-brand-50 text-brand-950">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-2.5 py-2.5 font-semibold sm:px-4">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ key, label, values }) => (
            <tr key={key} className="align-top even:bg-canvas">
              <th scope="row" className="px-2.5 py-2.5 font-semibold sm:px-4">{label}</th>
              {values.map((value, index) => (
                <td key={columns[index + 1]} className="px-2.5 py-2.5 text-copy sm:px-4">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

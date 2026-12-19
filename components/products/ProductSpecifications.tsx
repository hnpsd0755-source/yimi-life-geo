import type { ReactNode } from "react";

type SpecGroup = {
  title: string;
  rows: readonly (readonly [string, string])[];
};

export function SpecificationSection({ id, titleId, title, children }: {
  id?: string;
  titleId: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="site-section-compact scroll-mt-28 border-y border-line bg-canvas" aria-labelledby={titleId}>
      <div className="site-container">
        <h2 id={titleId} className="scroll-mt-28 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-5 grid min-w-0 gap-4">{children}</div>
      </div>
    </section>
  );
}

export function SpecificationGroup({ id, title, children }: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="grid min-w-0 scroll-mt-28 gap-4">
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      {children}
    </section>
  );
}

export function SpecificationTable({ title, columns, rows, showCaption = !columns, note }: {
  title: string;
  columns?: readonly string[];
  rows: readonly { key: string; label: ReactNode; values: readonly ReactNode[] }[];
  showCaption?: boolean;
  note?: { id: string; text: string };
}) {
  const wide = (columns?.length ?? 0) > 3;
  const headerClass = showCaption ? "bg-canvas" : "bg-brand-500";

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-white">
      <div className={wide ? "overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600" : undefined}
        role={wide ? "region" : undefined} aria-label={wide ? title : undefined} tabIndex={wide ? 0 : undefined}
      >
        <table aria-describedby={note?.id} className={`w-full table-fixed text-left text-sm leading-5 wrap-break-word sm:leading-6 ${wide ? "min-w-[26rem]" : ""}`}>
          <caption className={showCaption ? "bg-brand-500 px-3 py-2.5 text-left font-semibold text-ink sm:px-5" : "sr-only"}>{title}</caption>
          {(!columns || columns.length === 2) && <colgroup><col className="w-2/5" /><col /></colgroup>}
          {columns && (
            <thead className={`border-b border-line text-ink ${headerClass}`}>
              <tr>
                {columns.map((column) => <th key={column} scope="col" className="px-3 py-2.5 font-semibold sm:px-5">{column}</th>)}
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-line">
            {rows.map(({ key, label, values }) => (
              <tr key={key} className="align-top even:bg-canvas">
                <th scope="row" className="px-3 py-2.5 font-medium text-ink sm:px-5">{label}</th>
                {values.map((value, index) => <td key={columns?.[index + 1] ?? key} className="px-3 py-2.5 text-copy sm:px-5">{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p id={note.id} className="border-t border-line bg-canvas px-3 py-2.5 text-xs leading-5 text-copy sm:px-5">{note.text}</p>}
    </div>
  );
}

export function ProductSpecifications({
  id,
  title,
  groups,
  aliases = [],
  showTitle = false,
  paired = false,
}: {
  id: string;
  title: string;
  groups: readonly SpecGroup[];
  aliases?: readonly string[];
  showTitle?: boolean;
  paired?: boolean;
}) {
  return (
    <div id={id} className="min-w-0 scroll-mt-28" role="group" aria-label={title}>
      {aliases.map((alias) => <span key={alias} id={alias} className="block scroll-mt-28" />)}
      {showTitle && <h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3>}
      <div className={paired ? "grid min-w-0 items-start gap-4 lg:grid-cols-2" : "grid min-w-0 gap-4"}>
        {groups.map((group) => (
          <SpecificationTable key={group.title} title={group.title} rows={group.rows.map(([label, value]) => ({ key: label, label, values: [value] }))} />
        ))}
      </div>
    </div>
  );
}

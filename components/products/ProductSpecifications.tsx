type SpecGroup = {
  title: string;
  rows: readonly (readonly [string, string])[];
};

export function ProductSpecifications({
  id,
  title,
  groups,
  aliases = [],
  expanded = false,
}: {
  id: string;
  title: string;
  groups: readonly SpecGroup[];
  aliases?: readonly string[];
  expanded?: boolean;
}) {
  return (
    <details open={expanded} className="group overflow-hidden rounded-xl border border-line bg-white open:shadow-sm">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 bg-brand-500 px-4 py-3 text-base font-semibold text-slate-950 [&::-webkit-details-marker]:hidden sm:px-5">
        {title}
        <span aria-hidden="true" className="size-2 shrink-0 -translate-y-0.5 rotate-45 border-r border-b border-current group-open:translate-y-0.5 group-open:rotate-225" />
      </summary>
      <div id={id} className="scroll-mt-28 divide-y divide-line">
        {aliases.map((alias) => <span key={alias} id={alias} className="block scroll-mt-28" />)}
        {groups.map((group) => (
          <table key={group.title} className="w-full table-fixed text-left text-sm leading-6">
            <caption className="bg-canvas px-4 py-2.5 text-left font-semibold text-ink sm:px-5">{group.title}</caption>
            <colgroup>
              <col className="w-[40%]" />
              <col />
            </colgroup>
            <tbody className="divide-y divide-line">
              {group.rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" className="px-4 py-2.5 align-top font-medium text-ink wrap-break-word sm:px-5">{label}</th>
                  <td className="px-4 py-2.5 align-top text-copy wrap-break-word sm:px-5">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </details>
  );
}

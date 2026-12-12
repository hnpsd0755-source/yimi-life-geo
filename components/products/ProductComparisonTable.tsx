import type { ReactNode } from "react";
import { SpecificationTable } from "./ProductSpecifications";

export function ProductComparisonTable({
  title,
  columns,
  rows,
  showCaption,
  note,
}: {
  title: string;
  columns: readonly [string, string, string];
  rows: readonly { label: ReactNode; values: readonly [ReactNode, ReactNode]; key: string }[];
  showCaption?: boolean;
  note?: { id: string; text: string };
}) {
  return <SpecificationTable title={title} columns={columns} rows={rows} showCaption={showCaption} note={note} />;
}

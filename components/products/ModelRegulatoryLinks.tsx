import Link from "next/link";
import { getModelRegulatoryRecords } from "@/data/regulatoryRecords";

export function ModelRegulatoryLinks({ model }: { model: string }) {
  const records = getModelRegulatoryRecords(model);
  return (
    <ul className="mt-2 flex flex-wrap gap-x-5">
      {records.map(({ anchor, title, number }) => (
        <li key={anchor}>
          <Link href={`/manufacturing-quality#${anchor}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4">
            {title} ({number})
          </Link>
        </li>
      ))}
    </ul>
  );
}

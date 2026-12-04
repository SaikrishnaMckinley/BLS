import type { ReactNode } from "react";

export function DataTable({
  headers,
  rows,
  empty = "No records yet.",
}: {
  headers: string[];
  rows: ReactNode[][];
  empty?: string;
}) {
  if (!rows.length) {
    return <p className="rounded-md border border-dashed border-line bg-white px-5 py-10 text-center text-sm text-stone">{empty}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-md border border-line bg-white shadow-soft">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-line bg-parchment/80">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-caps text-[0.6875rem] tracking-[0.14em] text-stone-strong uppercase">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top text-ink">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatGrid({ items }: { items: { label: string; value: string; hint?: string }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-md border border-line bg-white p-5 shadow-soft">
          <dt className="font-caps text-[0.6875rem] tracking-[0.14em] text-stone uppercase">{item.label}</dt>
          <dd className="mt-3 font-display text-3xl text-purple-deep">{item.value}</dd>
          {item.hint ? <p className="mt-2 text-xs text-stone">{item.hint}</p> : null}
        </div>
      ))}
    </dl>
  );
}

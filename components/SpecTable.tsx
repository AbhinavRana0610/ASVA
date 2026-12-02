// Numbered specification table, laid out like the catalogue's spec sheets.
export default function SpecTable({ rows, title = "Technical specification" }: { rows: [string, string][]; title?: string }) {
  return (
    <div className="overflow-hidden border border-forest-950/10">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-forest text-white">
            <th scope="col" className="w-16 px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]">Sr.</th>
            <th scope="col" colSpan={2} className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]">
              {title}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} className={`border-t border-forest-950/10 transition-colors hover:bg-mint-200/60 ${i % 2 ? "bg-white" : "bg-mint"}`}>
              <td className="px-4 py-3.5 text-xs font-bold text-forest">{String(i + 1).padStart(2, "0")}</td>
              <th scope="row" className="w-2/5 px-4 py-3.5 font-normal text-forest-950/60">
                {k}
              </th>
              <td className="px-4 py-3.5 text-forest-950">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

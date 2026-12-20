export default function ContentTable({ label, columns, rows }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
    >
      <table className="w-full min-w-lg border-collapse text-left text-[0.875rem] leading-relaxed">
        <thead className="bg-teal-50 text-brand-navy">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([heading, ...cells]) => (
            <tr key={heading} className="border-t border-slate-200">
              <th scope="row" className="px-4 py-3 align-top font-semibold text-brand-navy">{heading}</th>
              {cells.map((cell, index) => (
                <td key={columns[index + 1]} className="px-4 py-3 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

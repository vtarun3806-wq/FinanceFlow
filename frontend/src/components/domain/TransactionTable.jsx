import Badge from '../ui/Badge.jsx'
import { formatDate, formatMoney } from '../../utils/format.js'
import { CATEGORY_COLORS } from '../../data/mockData.js'
import { useState } from 'react'

export default function TransactionTable({ type, rows, onEdit, onDelete, showAccount = false }) {
  const [filter, setFilter] = useState('')

  const filtered = rows.filter((r) =>
    `${r.category} ${r.source || r.merchant || ''} ${r.description || ''}`
      .toLowerCase()
      .includes(filter.toLowerCase())
  )

  return (
    <div>
      <div className="px-6 pb-4">
        <div className="relative max-w-xs">
          <svg
            className="pointer-events-none absolute inset-y-0 left-3 my-auto h-4 w-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter transactions…"
            className="input !py-2 pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">{type === 'income' ? 'Source' : 'Merchant'}</th>
              <th className="hidden px-6 py-3 md:table-cell">Date</th>
              {showAccount && <th className="hidden px-6 py-3 lg:table-cell">Account</th>}
              <th className="px-6 py-3 text-right">Amount</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((row) => (
              <tr key={row.id} className="group transition hover:bg-slate-50/70">
                <td className="px-6 py-3.5">
                  <span className="flex items-center gap-3">
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                      style={{ backgroundColor: `${CATEGORY_COLORS[row.category] || '#94a3b8'}1f`, color: CATEGORY_COLORS[row.category] || '#94a3b8' }}
                    >
                      {row.category[0]}
                    </span>
                    <span className="font-medium text-slate-900">{row.category}</span>
                  </span>
                </td>
                <td className="max-w-[220px] px-6 py-3.5">
                  <p className="truncate font-medium text-slate-700">{row.source || row.merchant}</p>
                  {row.description && <p className="truncate text-xs text-slate-400">{row.description}</p>}
                </td>
                <td className="hidden px-6 py-3.5 text-slate-500 md:table-cell">{formatDate(row.date)}</td>
                {showAccount && <td className="hidden px-6 py-3.5 lg:table-cell"><Badge tone="slate">{row.account}</Badge></td>}
                <td
                  className={`px-6 py-3.5 text-right font-semibold tabular-nums ${
                    type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                  }`}
                >
                  {type === 'income' ? '+' : '−'}{formatMoney(row.amount)}
                </td>
                <td className="px-6 py-3.5 text-right">
                  <div className="flex justify-end gap-1 opacity-0 transition group-hover:opacity-100">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        aria-label="Edit"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Delete"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-10 text-center text-sm text-slate-400">
                  No transactions match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

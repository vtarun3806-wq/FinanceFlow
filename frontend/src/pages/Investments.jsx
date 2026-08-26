import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Modal from '../components/ui/Modal.jsx'
import Select from '../components/ui/Select.jsx'
import Input from '../components/ui/Input.jsx'
import MoneyInput from '../components/domain/MoneyInput.jsx'
import Badge from '../components/ui/Badge.jsx'
import InvestmentHoldingRow from '../components/domain/InvestmentHoldingRow.jsx'
import DonutChart, { Legend } from '../components/charts/DonutChart.jsx'
import LineChart from '../components/charts/LineChart.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { investments } from '../data/mockData.js'
import { formatDate, formatMoney, formatPercent } from '../utils/format.js'

const allocationData = [
  { label: 'Equities (ETF)', value: 25584.54, color: '#4f46e5' },
  { label: 'Index Funds', value: 9962.54, color: '#10b981' },
  { label: 'Crypto', value: 3760.65, color: '#f59e0b' },
  { label: 'Bonds', value: 4338, color: '#0ea5e9' },
  { label: 'REIT', value: 1972.5, color: '#a855f7' },
]

const portfolioSeries = [
  31800, 32200, 31900, 33400, 34100, 33900, 35600, 36200, 37100, 38900, 40200, 42580,
].map((v, i) => ({ label: `m${i}`, value: v }))

const typeTone = {
  BUY: 'emerald',
  SELL: 'rose',
  DIVIDEND: 'sky',
}

export default function Investments() {
  const { push } = useToast()
  const [transactions, setTransactions] = useState(investments.transactions)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ type: 'BUY', symbol: '', shares: '', price: '' })
  const [errors, setErrors] = useState({})

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.symbol) errs.symbol = 'Symbol is required'
    const amount = parseFloat(form.price)
    if (!form.price || Number.isNaN(amount) || amount <= 0) errs.price = 'Enter a valid price'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    const total = form.type === 'DIVIDEND' ? parseFloat(form.price) : parseFloat(form.shares || 0) * parseFloat(form.price || 0)
    setTransactions((prev) => [
      { id: Date.now(), date: new Date().toISOString().slice(0, 10), type: form.type, symbol: form.symbol, shares: parseFloat(form.shares || 0), price: parseFloat(form.price || 0), amount: total },
      ...prev,
    ])
    push({ type: 'success', title: 'Transaction recorded', message: `${form.type} ${form.symbol} added.` })
    setModalOpen(false)
    setForm({ type: 'BUY', symbol: '', shares: '', price: '' })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Investments</h1>
          <p className="mt-1 text-sm text-slate-500">Monitor your portfolio and grow your wealth.</p>
        </div>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Record transaction
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Portfolio value" value={formatMoney(investments.totalValue)} type="balance" delta={21.66} deltaLabel="all time" />
        <StatCard label="Total invested" value={formatMoney(investments.investedAmount)} type="net" />
        <StatCard label="Total return" value={formatMoney(investments.totalReturn)} type="income" delta={21.66} deltaLabel="ROI" />
        <StatCard label="Monthly contribution" value={formatMoney(investments.monthlyContributions)} type="net" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Portfolio Value" subtitle="Growth over the last 12 months" className="lg:col-span-2">
          <div className="p-6">
            <p className="mb-4 text-2xl font-bold tabular-nums text-slate-900">{formatMoney(investments.totalValue)}</p>
            <LineChart data={portfolioSeries} color="#8b5cf6" />
          </div>
        </Card>

        <Card title="Asset Allocation">
          <div className="flex flex-col items-center gap-5 p-6">
            <DonutChart
              data={allocationData}
              centerValue={formatPercent(investments.totalReturnPct)}
              centerLabel="return"
              size={170}
            />
            <div className="w-full">
              <Legend data={allocationData} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {investments.accounts.map((account) => (
          <div key={account.id} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{account.name}</p>
              <Badge tone="slate">{account.type}</Badge>
            </div>
            <p className="mt-3 text-xl font-bold tabular-nums text-slate-900">{formatMoney(account.balance)}</p>
            <p className={`mt-1 text-xs font-semibold tabular-nums ${account.returnPct >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {formatPercent(account.returnPct)} return
            </p>
          </div>
        ))}
      </div>

      <Card title="Holdings" subtitle="Your current positions">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3">Asset</th>
                <th className="hidden px-6 py-3 lg:table-cell">Type</th>
                <th className="hidden px-6 py-3 md:table-cell">Shares</th>
                <th className="hidden px-6 py-3 lg:table-cell">Price</th>
                <th className="px-6 py-3">Value</th>
                <th className="hidden px-6 py-3 sm:table-cell">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {investments.holdings.map((holding) => (
                <InvestmentHoldingRow key={holding.id} holding={holding} />
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Transactions" subtitle="Recent activity">
        <ul className="divide-y divide-slate-100">
          {transactions.map((t) => (
            <li key={t.id} className="flex items-center gap-3 px-6 py-3.5">
              <Badge tone={typeTone[t.type]}>{t.type}</Badge>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{t.symbol}</p>
                <p className="text-xs text-slate-500">
                  {formatDate(t.date)}
                  {t.shares > 0 && ` · ${t.shares} shares @ ${formatMoney(t.price)}`}
                </p>
              </div>
              <span className="text-sm font-semibold tabular-nums text-slate-900">{formatMoney(t.amount)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Record transaction"
        subtitle="Log a buy, sell, or dividend."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Type" name="type" value={form.type} onChange={(e) => set('type', e.target.value)}>
              <option value="BUY">Buy</option>
              <option value="SELL">Sell</option>
              <option value="DIVIDEND">Dividend</option>
            </Select>
            <Input
              label="Symbol"
              name="symbol"
              placeholder="e.g. VOO, BTC"
              value={form.symbol}
              onChange={(e) => set('symbol', e.target.value.toUpperCase())}
              error={errors.symbol}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <MoneyInput
              label="Shares"
              name="shares"
              placeholder="0"
              value={form.shares}
              onChange={(e) => set('shares', e.target.value)}
            />
            <MoneyInput
              label="Price"
              name="price"
              placeholder="0.00"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              error={errors.price}
            />
            <Input
              label="Date"
              name="date"
              type="date"
              value={new Date().toISOString().slice(0, 10)}
              readOnly
              hint="Today"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Record transaction</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

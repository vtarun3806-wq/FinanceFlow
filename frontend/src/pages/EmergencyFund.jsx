import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Modal from '../components/ui/Modal.jsx'
import Input from '../components/ui/Input.jsx'
import MoneyInput from '../components/domain/MoneyInput.jsx'
import Badge from '../components/ui/Badge.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { emergencyFund } from '../data/mockData.js'
import { formatDate, formatMoney, pct } from '../utils/format.js'

export default function EmergencyFund() {
  const { push } = useToast()
  const [saved, setSaved] = useState(emergencyFund.savedAmount)
  const [contributions, setContributions] = useState(emergencyFund.contributions)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ amount: '500', source: 'Auto-transfer' })
  const [errors, setErrors] = useState({})

  const percent = pct(saved, emergencyFund.targetAmount)
  const remaining = emergencyFund.targetAmount - saved
  const monthsOfExpenses = saved / 5000

  const handleContribute = (e) => {
    e.preventDefault()
    const errs = {}
    const amount = parseFloat(form.amount)
    if (!form.amount || Number.isNaN(amount) || amount <= 0) errs.amount = 'Enter a valid amount'
    if (!form.source) errs.source = 'Source is required'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSaved((s) => s + amount)
    setContributions((prev) => [
      { id: Date.now(), date: new Date().toISOString().slice(0, 10), amount, source: form.source },
      ...prev,
    ])
    push({ type: 'success', title: 'Contribution added', message: `${formatMoney(amount)} added to your emergency fund.` })
    setModalOpen(false)
    setForm({ amount: '500', source: 'Auto-transfer' })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Emergency Fund</h1>
          <p className="mt-1 text-sm text-slate-500">Your safety net for life's unexpected moments.</p>
        </div>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add contribution
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Saved so far" value={formatMoney(saved)} type="balance" delta={percent} deltaLabel="of target" />
        <StatCard label="Target amount" value={formatMoney(emergencyFund.targetAmount)} type="net" />
        <StatCard label="Remaining" value={formatMoney(remaining)} type="expenses" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Overall progress</p>
                <p className="mt-1 text-3xl font-bold tabular-nums text-slate-900">{formatMoney(saved)}</p>
              </div>
              <Badge tone="emerald" dot>{monthsOfExpenses.toFixed(1)} months of expenses covered</Badge>
            </div>
            <div className="mt-4">
              <ProgressBar value={saved} max={emergencyFund.targetAmount} showLabel label={`${percent.toFixed(0)}% of target`} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-center">
              <div>
                <p className="text-lg font-bold tabular-nums text-slate-900">{formatMoney(emergencyFund.monthlyContribution)}</p>
                <p className="text-xs text-slate-500">auto-save / month</p>
              </div>
              <div>
                <p className="text-lg font-bold tabular-nums text-slate-900">{formatMoney(remaining)}</p>
                <p className="text-xs text-slate-500">left to reach target</p>
              </div>
              <div>
                <p className="text-lg font-bold tabular-nums text-slate-900">
                  {Math.ceil(remaining / emergencyFund.monthlyContribution)}
                </p>
                <p className="text-xs text-slate-500">months to goal</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Milestones">
          <ul className="space-y-4 p-6">
            {emergencyFund.milestones.map((m) => {
              const reached = saved >= m.amount
              return (
                <li key={m.label} className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      reached ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {reached ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      <span className="text-xs font-bold">{String(m.label.split(' ')[0])}</span>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-700">{m.label}</p>
                    <p className="text-xs text-slate-500">{formatMoney(m.amount)}</p>
                  </div>
                  <Badge tone={reached ? 'emerald' : 'slate'}>{reached ? 'Reached' : 'Next'}</Badge>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>

      <Card title="Contribution history" subtitle="Recent deposits into your fund">
        <ul className="divide-y divide-slate-100">
          {contributions.map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-6 py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-6.75 6.75M12 4.5l6.75 6.75" />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900">{c.source}</p>
                <p className="text-xs text-slate-500">{formatDate(c.date)}</p>
              </div>
              <span className="text-sm font-semibold tabular-nums text-emerald-600">+{formatMoney(c.amount)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add contribution"
        subtitle="Add money to your emergency fund."
      >
        <form onSubmit={handleContribute} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <MoneyInput
              label="Amount"
              name="amount"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              error={errors.amount}
            />
            <Input
              label="Source"
              name="source"
              placeholder="e.g. Auto-transfer, Bonus"
              value={form.source}
              onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
              error={errors.source}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Add to fund</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

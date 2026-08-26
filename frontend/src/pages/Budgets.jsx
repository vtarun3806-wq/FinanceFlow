import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Modal from '../components/ui/Modal.jsx'
import Input from '../components/ui/Input.jsx'
import MoneyInput from '../components/domain/MoneyInput.jsx'
import BudgetCard from '../components/domain/BudgetCard.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { budgets, EXPENSE_CATEGORIES, CATEGORY_COLORS } from '../data/mockData.js'
import { formatMoney } from '../utils/format.js'

export default function Budgets() {
  const { push } = useToast()
  const [items, setItems] = useState(budgets)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ category: '', limit: '' })
  const [errors, setErrors] = useState({})

  const totalBudget = items.reduce((s, b) => s + b.monthlyLimit, 0)
  const totalSpent = items.reduce((s, b) => s + b.spent, 0)
  const overCount = items.filter((b) => b.spent > b.monthlyLimit).length

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleCreate = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.category) errs.category = 'Select a category'
    if (items.some((b) => b.category === form.category)) errs.category = 'A budget for this category already exists'
    const limit = parseFloat(form.limit)
    if (!form.limit || Number.isNaN(limit) || limit <= 0) errs.limit = 'Enter a valid limit'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setItems((prev) => [
      ...prev,
      { id: Date.now(), category: form.category, monthlyLimit: limit, spent: 0 },
    ])
    push({ type: 'success', title: 'Budget created', message: `Monthly budget for ${form.category} set.` })
    setModalOpen(false)
    setForm({ category: '', limit: '' })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Budgets</h1>
          <p className="mt-1 text-sm text-slate-500">Set monthly limits per category and stay on track.</p>
        </div>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create budget
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Monthly budget" value={formatMoney(totalBudget)} type="net" />
        <StatCard label="Spent in total" value={formatMoney(totalSpent)} type="expenses" delta={-2.1} deltaLabel="avg utilization" />
        <StatCard label="Categories over limit" value={String(overCount)} type="balance" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((budget) => (
          <BudgetCard key={budget.id} budget={budget} />
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create budget"
        subtitle="Set a monthly spending limit for a category."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="label">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {EXPENSE_CATEGORIES.map((cat) => {
                const used = items.some((b) => b.category === cat)
                const selected = form.category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    disabled={used}
                    onClick={() => set('category', cat)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                      used
                        ? 'cursor-not-allowed border-slate-100 text-slate-300'
                        : selected
                          ? 'border-primary-600 bg-primary-50 text-primary-700 ring-2 ring-primary-500/30'
                          : 'border-slate-200 text-slate-600 hover:border-primary-300 hover:bg-primary-50'
                    }`}
                  >
                    <span className="flex items-center justify-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: used ? '#cbd5e1' : CATEGORY_COLORS[cat] }} />
                      {cat}
                    </span>
                  </button>
                )
              })}
            </div>
            {errors.category && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.category}</p>}
          </div>
          <MoneyInput
            label="Monthly limit"
            name="limit"
            placeholder="0.00"
            value={form.limit}
            onChange={(e) => set('limit', e.target.value)}
            error={errors.limit}
            hint="You'll get alerts when you reach 75% and 100%."
          />
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Create budget</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

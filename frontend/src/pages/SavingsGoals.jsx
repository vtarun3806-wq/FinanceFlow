import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Modal from '../components/ui/Modal.jsx'
import Input from '../components/ui/Input.jsx'
import MoneyInput from '../components/domain/MoneyInput.jsx'
import GoalCard from '../components/domain/GoalCard.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { savingsGoals } from '../data/mockData.js'
import { formatMoney } from '../utils/format.js'

export default function SavingsGoals() {
  const { push } = useToast()
  const [goals, setGoals] = useState(savingsGoals)
  const [modal, setModal] = useState(null)
  const [addMoneyModal, setAddMoneyModal] = useState(null)
  const [errors, setErrors] = useState({})

  const totalSaved = goals.reduce((s, g) => s + g.savedAmount, 0)
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0)
  const completed = goals.filter((g) => g.savedAmount >= g.targetAmount).length

  const formInitial = {
    name: modal?.name || '',
    emoji: modal?.emoji || '🎯',
    targetAmount: modal?.targetAmount ? String(modal.targetAmount) : '',
    targetDate: modal?.targetDate || '',
    monthlyContribution: modal?.monthlyContribution ? String(modal.monthlyContribution) : '',
    color: modal?.color || '#4f46e5',
  }

  const [form, setForm] = useState(formInitial)
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSaveGoal = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Goal name is required'
    const target = parseFloat(form.targetAmount)
    if (!form.targetAmount || Number.isNaN(target) || target <= 0) errs.targetAmount = 'Enter a valid target'
    if (!form.targetDate) errs.targetDate = 'Target date is required'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    if (modal?.id) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === modal.id
            ? { ...g, name: form.name, emoji: form.emoji, targetAmount: target, targetDate: form.targetDate, monthlyContribution: parseFloat(form.monthlyContribution || 0), color: form.color }
            : g
        )
      )
      push({ type: 'success', title: 'Goal updated', message: 'Your savings goal was updated.' })
    } else {
      setGoals((prev) => [
        ...prev,
        { id: Date.now(), name: form.name, emoji: form.emoji, targetAmount: target, savedAmount: 0, targetDate: form.targetDate, monthlyContribution: parseFloat(form.monthlyContribution || 0), color: form.color },
      ])
      push({ type: 'success', title: 'Goal created', message: 'Your savings goal is ready.' })
    }
    setModal(null)
  }

  const handleAddMoney = (e) => {
    e.preventDefault()
    const errs = {}
    const amount = parseFloat(form.amount)
    if (!form.amount || Number.isNaN(amount) || amount <= 0) errs.amount = 'Enter a valid amount'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setGoals((prev) => prev.map((g) => (g.id === addMoneyModal.id ? { ...g, savedAmount: g.savedAmount + amount } : g)))
    push({ type: 'success', title: 'Money added', message: `${formatMoney(amount)} added to "${addMoneyModal.name}".` })
    setAddMoneyModal(null)
    setForm({ amount: '' })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Savings Goals</h1>
          <p className="mt-1 text-sm text-slate-500">Save for the things that matter most.</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setForm({ name: '', emoji: '🎯', targetAmount: '', targetDate: '', monthlyContribution: '', color: '#4f46e5' })
            setErrors({})
            setModal({})
          }}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New goal
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total saved" value={formatMoney(totalSaved)} type="balance" delta={12.4} deltaLabel="this year" />
        <StatCard label="Combined target" value={formatMoney(totalTarget)} type="net" />
        <StatCard label="Goals completed" value={String(completed)} type="income" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            onAddMoney={(g) => {
              setForm({ amount: String(g.monthlyContribution || 100) })
              setErrors({})
              setAddMoneyModal(g)
            }}
            onEdit={(g) => {
              setForm({
                name: g.name,
                emoji: g.emoji,
                targetAmount: String(g.targetAmount),
                targetDate: g.targetDate,
                monthlyContribution: String(g.monthlyContribution),
                color: g.color,
              })
              setErrors({})
              setModal(g)
            }}
          />
        ))}
      </div>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.id ? 'Edit goal' : 'New savings goal'}
        subtitle="Set a target amount and a date to keep yourself accountable."
      >
        <form onSubmit={handleSaveGoal} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Goal name" name="name" placeholder="e.g. New Car" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
            <Input label="Emoji" name="emoji" placeholder="🎯" value={form.emoji} onChange={(e) => set('emoji', e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <MoneyInput label="Target amount" name="targetAmount" placeholder="0.00" value={form.targetAmount} onChange={(e) => set('targetAmount', e.target.value)} error={errors.targetAmount} />
            <Input label="Target date" name="targetDate" type="date" value={form.targetDate} onChange={(e) => set('targetDate', e.target.value)} error={errors.targetDate} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <MoneyInput label="Monthly contribution" name="monthlyContribution" placeholder="0.00" value={form.monthlyContribution} onChange={(e) => set('monthlyContribution', e.target.value)} />
            <div>
              <label className="label">Accent color</label>
              <div className="flex items-center gap-2">
                {['#4f46e5', '#10b981', '#f59e0b', '#0ea5e9', '#f43f5e', '#8b5cf6'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => set('color', color)}
                    className={`h-8 w-8 rounded-full transition ${form.color === color ? 'ring-2 ring-slate-900 ring-offset-2' : ''}`}
                    style={{ backgroundColor: color }}
                    aria-label={`Color ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
            <button type="submit" className="btn-primary">{modal?.id ? 'Save changes' : 'Create goal'}</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!addMoneyModal}
        onClose={() => setAddMoneyModal(null)}
        title={`Add to "${addMoneyModal?.name}"`}
        subtitle="Contribute toward this goal."
        size="sm"
      >
        <form onSubmit={handleAddMoney} className="space-y-4">
          <MoneyInput
            label="Amount"
            name="amount"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set('amount', e.target.value)}
            error={errors.amount}
          />
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setAddMoneyModal(null)}>Cancel</button>
            <button type="submit" className="btn-primary">Add money</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

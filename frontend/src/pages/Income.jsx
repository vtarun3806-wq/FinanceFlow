import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Modal from '../components/ui/Modal.jsx'
import TransactionForm from '../components/domain/TransactionForm.jsx'
import TransactionTable from '../components/domain/TransactionTable.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { incomeTransactions, computeDashboardTotals } from '../data/mockData.js'
import { formatMoney, currentMonthKey } from '../utils/format.js'

export default function Income() {
  const { push } = useToast()
  const [rows, setRows] = useState(incomeTransactions)
  const [modal, setModal] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const month = currentMonthKey()
  const totals = computeDashboardTotals()
  const monthIncome = rows.filter((r) => r.date.slice(0, 7) === month).reduce((s, r) => s + r.amount, 0)
  const count = rows.length

  const handleSave = (data) => {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      if (data.id) {
        setRows((prev) => prev.map((r) => (r.id === data.id ? { ...r, ...data } : r)))
        push({ type: 'success', title: 'Income updated', message: 'Your income entry was saved.' })
      } else {
        setRows((prev) => [{ ...data, id: Date.now() }, ...prev])
        push({ type: 'success', title: 'Income added', message: 'Your income entry was recorded.' })
      }
      setModal(null)
    }, 500)
  }

  const handleDelete = () => {
    setRows((prev) => prev.filter((r) => r.id !== confirmDelete.id))
    push({ type: 'success', title: 'Income deleted', message: 'The entry was removed.' })
    setConfirmDelete(null)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Income</h1>
          <p className="mt-1 text-sm text-slate-500">Track all the money coming in.</p>
        </div>
        <button className="btn-primary" onClick={() => setModal({})}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add income
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Income this month" value={formatMoney(monthIncome)} type="income" delta={6.2} deltaLabel="vs last month" />
        <StatCard label="Total recorded" value={formatMoney(totals.totalIncome)} type="income" />
        <StatCard label="Transactions" value={String(count)} type="net" />
      </div>

      <Card title="All income" subtitle="Manage your income entries">
        <TransactionTable
          type="income"
          rows={rows}
          showAccount
          onEdit={(row) => setModal(row)}
          onDelete={(row) => setConfirmDelete(row)}
        />
      </Card>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.id ? 'Edit income' : 'Add income'}
        subtitle={modal?.id ? 'Update this income entry.' : 'Record a new income entry.'}
      >
        <TransactionForm
          type="income"
          initial={modal || {}}
          submitting={submitting}
          onSubmit={handleSave}
          onCancel={() => setModal(null)}
        />
      </Modal>

      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title="Delete income?"
        subtitle="This action cannot be undone."
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button className="btn-secondary" onClick={() => setConfirmDelete(null)}>Cancel</button>
            <button className="btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        }
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to delete the {confirmDelete?.source} income of{' '}
          <span className="font-semibold text-slate-900">{confirmDelete ? formatMoney(confirmDelete.amount) : ''}</span>?
        </p>
      </Modal>
    </div>
  )
}

import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Textarea from '../ui/Textarea.jsx'
import MoneyInput from './MoneyInput.jsx'
import CategorySelect from './CategorySelect.jsx'
import Select from '../ui/Select.jsx'
import Button from '../ui/Button.jsx'

const ACCOUNTS = ['Checking', 'Savings', 'Credit Card', 'Investment']

export default function TransactionForm({ type, initial = {}, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    category: initial.category || '',
    source: initial.source || '',
    merchant: initial.merchant || '',
    description: initial.description || '',
    amount: initial.amount ? String(initial.amount) : '',
    date: initial.date || new Date().toISOString().slice(0, 10),
    account: initial.account || 'Checking',
  })
  const [errors, setErrors] = useState({})

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const validate = () => {
    const errs = {}
    if (!form.category) errs.category = 'Category is required'
    const sourceField = type === 'income' ? form.source : form.merchant
    if (!sourceField) errs[type === 'income' ? 'source' : 'merchant'] = type === 'income' ? 'Source is required' : 'Merchant is required'
    const amount = parseFloat(form.amount)
    if (!form.amount || Number.isNaN(amount) || amount <= 0) errs.amount = 'Enter a valid amount'
    if (!form.date) errs.date = 'Date is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    onSubmit({ ...form, amount: parseFloat(form.amount) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <CategorySelect
          label="Category"
          type={type}
          name="category"
          value={form.category}
          onChange={(e) => set('category', e.target.value)}
          error={errors.category}
        />
        {type === 'income' ? (
          <Input
            label="Source"
            name="source"
            placeholder="e.g. Salary, Freelance project"
            value={form.source}
            onChange={(e) => set('source', e.target.value)}
            error={errors.source}
          />
        ) : (
          <Input
            label="Merchant"
            name="merchant"
            placeholder="e.g. Whole Foods"
            value={form.merchant}
            onChange={(e) => set('merchant', e.target.value)}
            error={errors.merchant}
          />
        )}
      </div>

      <Textarea
        label="Description"
        name="description"
        placeholder="Optional note…"
        value={form.description}
        onChange={(e) => set('description', e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <MoneyInput
          label="Amount"
          name="amount"
          placeholder="0.00"
          value={form.amount}
          onChange={(e) => set('amount', e.target.value)}
          error={errors.amount}
        />
        <Input
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={(e) => set('date', e.target.value)}
          error={errors.date}
        />
        <Select label="Account" name="account" value={form.account} onChange={(e) => set('account', e.target.value)}>
          {ACCOUNTS.map((acc) => (
            <option key={acc} value={acc}>
              {acc}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : initial.id ? 'Save changes' : 'Add transaction'}
        </Button>
      </div>
    </form>
  )
}

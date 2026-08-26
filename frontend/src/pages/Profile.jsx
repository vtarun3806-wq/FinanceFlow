import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Select from '../components/ui/Select.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Modal from '../components/ui/Modal.jsx'
import { useToast } from '../contexts/ToastContext.jsx'
import { userProfile, accounts } from '../data/mockData.js'
import { formatDate, formatMoney } from '../utils/format.js'

export default function Profile() {
  const { push } = useToast()
  const [profile, setProfile] = useState({
    name: userProfile.name,
    email: userProfile.email,
    plan: userProfile.plan,
    currency: userProfile.currency,
    monthlyIncomeTarget: String(userProfile.monthlyIncomeTarget),
    bio: 'Product designer who loves coffee, travel, and spreadsheets.',
    location: 'New York, USA',
  })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)
  const [dangerOpen, setDangerOpen] = useState(false)

  const set = (key, value) => setProfile((p) => ({ ...p, [key]: value }))
  const setPw = (key, value) => setPasswords((p) => ({ ...p, [key]: value }))

  const handleSaveProfile = (e) => {
    e.preventDefault()
    setSaved(true)
    push({ type: 'success', title: 'Profile saved', message: 'Your profile was updated successfully.' })
    setTimeout(() => setSaved(false), 2500)
  }

  const handleChangePassword = (e) => {
    e.preventDefault()
    const errs = {}
    if (!passwords.current) errs.current = 'Current password is required'
    if (passwords.next.length < 8) errs.next = 'New password must be at least 8 characters'
    if (passwords.confirm !== passwords.next) errs.confirm = 'Passwords do not match'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setPasswords({ current: '', next: '', confirm: '' })
    push({ type: 'success', title: 'Password changed', message: 'Your password was updated successfully.' })
  }

  const handleDeleteAccount = () => {
    setDangerOpen(false)
    push({ type: 'warning', title: 'Account deletion', message: 'This is a demo — no account was deleted.' })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Profile & Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your personal information, security, and preferences.</p>
      </div>

      <Card title="Profile" subtitle="Your personal information">
        <div className="flex flex-col gap-6 p-6 sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:w-48">
            <Avatar name={profile.name} color="#4f46e5" size="lg" />
            <button
              onClick={() => push({ type: 'info', title: 'Upload photo', message: 'Photo upload is disabled in this demo.' })}
              className="text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              Change photo
            </button>
            <Badge tone="indigo" dot>{profile.plan} member</Badge>
            <p className="text-center text-xs text-slate-400">Member since {formatDate(userProfile.memberSince)}</p>
          </div>
          <form onSubmit={handleSaveProfile} className="flex-1 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full name" name="name" value={profile.name} onChange={(e) => set('name', e.target.value)} />
              <Input label="Email address" name="email" type="email" value={profile.email} onChange={(e) => set('email', e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Location" name="location" value={profile.location} onChange={(e) => set('location', e.target.value)} />
              <Select label="Currency" name="currency" value={profile.currency} onChange={(e) => set('currency', e.target.value)}>
                <option value="USD">USD — US Dollar</option>
                <option value="EUR">EUR — Euro</option>
                <option value="GBP">GBP — British Pound</option>
                <option value="INR">INR — Indian Rupee</option>
              </Select>
            </div>
            <div>
              <Input
                label="Monthly income target"
                name="monthlyIncomeTarget"
                value={profile.monthlyIncomeTarget}
                onChange={(e) => set('monthlyIncomeTarget', e.target.value)}
                hint="Used to calculate your savings rate."
              />
            </div>
            <div>
              <label className="label">Bio</label>
              <textarea
                className="input min-h-[80px] resize-y"
                value={profile.bio}
                onChange={(e) => set('bio', e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit">Save changes</Button>
              {saved && <Badge tone="emerald" dot>Saved</Badge>}
            </div>
          </form>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Security" subtitle="Change your password">
          <form onSubmit={handleChangePassword} className="space-y-4 p-6">
            <Input label="Current password" name="current" type="password" value={passwords.current} onChange={(e) => setPw('current', e.target.value)} error={errors.current} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="New password" name="next" type="password" value={passwords.next} onChange={(e) => setPw('next', e.target.value)} error={errors.next} />
              <Input label="Confirm password" name="confirm" type="password" value={passwords.confirm} onChange={(e) => setPw('confirm', e.target.value)} error={errors.confirm} />
            </div>
            <Button type="submit" variant="secondary">Update password</Button>
          </form>
        </Card>

        <Card title="Connected Accounts" subtitle="Linked financial accounts">
          <ul className="divide-y divide-slate-100">
            {accounts.map((account) => (
              <li key={account.id} className="flex items-center gap-3 px-6 py-3.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${account.color}1f` }}
                >
                  <svg className="h-4 w-4" style={{ color: account.color }} fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900">{account.name}</p>
                  <p className="text-xs text-slate-500">{account.type}</p>
                </div>
                <span className={`text-sm font-semibold tabular-nums ${account.balance < 0 ? 'text-rose-600' : 'text-slate-900'}`}>
                  {formatMoney(account.balance)}
                </span>
                <Badge tone="emerald" dot>Linked</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Preferences">
        <div className="space-y-4 p-6">
          {[
            { title: 'Email notifications', desc: 'Budget alerts, goal reminders, and weekly summaries.', on: true },
            { title: 'Budget alerts', desc: 'Notify me at 75% and 100% of each budget.', on: true },
            { title: 'Monthly summary report', desc: 'Receive a breakdown of your finances each month.', on: false },
            { title: 'Two-factor authentication', desc: 'Extra security layer for your account.', on: false },
          ].map((pref) => (
            <div key={pref.title} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">{pref.title}</p>
                <p className="text-sm text-slate-500">{pref.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => push({ type: 'success', title: 'Preference updated', message: `${pref.title} ${pref.on ? 'disabled' : 'enabled'}.` })}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${pref.on ? 'bg-primary-600' : 'bg-slate-300'}`}
                aria-label={`Toggle ${pref.title}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${pref.on ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Danger Zone">
        <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">Delete account</p>
            <p className="text-sm text-slate-500">Permanently delete your account and all financial data.</p>
          </div>
          <button className="btn-danger" onClick={() => setDangerOpen(true)}>Delete account</button>
        </div>
      </Card>

      <Modal
        open={dangerOpen}
        onClose={() => setDangerOpen(false)}
        title="Delete account?"
        subtitle="This action is permanent and cannot be undone."
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button className="btn-secondary" onClick={() => setDangerOpen(false)}>Cancel</button>
            <button className="btn-danger" onClick={handleDeleteAccount}>Delete permanently</button>
          </div>
        }
      >
        <p className="text-sm text-slate-600">
          All of your transactions, budgets, goals, and settings will be removed from our servers.
        </p>
      </Modal>
    </div>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input.jsx'
import Button from '../../components/ui/Button.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'

export default function Register() {
  const navigate = useNavigate()
  const { push } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', agree: false })
  const [errors, setErrors] = useState({})

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const passwordStrength = form.password.length
  const strength =
    passwordStrength === 0 ? null : passwordStrength < 8 ? { label: 'Weak', color: 'bg-rose-500' } : passwordStrength < 12 ? { label: 'Good', color: 'bg-amber-500' } : { label: 'Strong', color: 'bg-emerald-500' }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    if (!form.agree) errs.agree = 'You must accept the terms'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      push({ type: 'success', title: 'Account created!', message: 'Welcome to FinanceFlow.' })
      navigate('/dashboard')
    }, 800)
  }

  return (
    <div className="card p-8 sm:p-10">
      <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
      <p className="mt-1.5 text-sm text-slate-500">Start managing your money in minutes. Free forever.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <Input
          label="Full name"
          name="name"
          placeholder="Alex Morgan"
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          error={errors.name}
        />
        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => set('email', e.target.value)}
          error={errors.email}
        />
        <div>
          <Input
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            value={form.password}
            onChange={(e) => set('password', e.target.value)}
            error={errors.password}
          />
          {strength && (
            <div className="mt-2">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`h-1 flex-1 rounded-full ${strength.color} ${bar > (strength.label === 'Weak' ? 1 : strength.label === 'Good' ? 2 : 3) ? 'opacity-25' : ''}`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-500">Password strength: {strength.label}</p>
            </div>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) => set('agree', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span>
            I agree to the <span className="font-semibold text-primary-600">Terms of Service</span> and{' '}
            <span className="font-semibold text-primary-600">Privacy Policy</span>.
          </span>
        </label>
        {errors.agree && <p className="-mt-3 text-xs font-medium text-rose-600">{errors.agree}</p>}

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
          Log in
        </Link>
      </p>
    </div>
  )
}

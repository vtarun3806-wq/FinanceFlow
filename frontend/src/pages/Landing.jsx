import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Track every dollar',
    description: 'Log income and expenses in seconds with smart categories and automatic recurring transaction detection.',
    icon: 'M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941',
  },
  {
    title: 'Stay on budget',
    description: 'Set monthly budgets per category and get real-time progress bars so you never overspend again.',
    icon: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
  },
  {
    title: 'Grow your wealth',
    description: 'Track investments, savings goals, and your emergency fund in one beautiful, unified dashboard.',
    icon: 'M4.5 19.5l6-6 4.5 4.5 4.5-4.5M4.5 9.75l6-6 4.5 4.5 4.5-4.5',
  },
  {
    title: 'Understand your money',
    description: 'Powerful reports and analytics reveal your spending patterns, savings rate, and net worth trajectory.',
    icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z' },
]

const steps = [
  { n: '01', title: 'Create your account', text: 'Sign up for free and secure your data with JWT authentication.' },
  { n: '02', title: 'Link your money', text: 'Add income, expenses, budgets, and goals — import or enter manually.' },
  { n: '03', title: 'Watch it grow', text: 'Get insights, stay on budget, and build your financial future.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
              </svg>
            </span>
            <span className="text-lg font-bold text-slate-900">FinanceFlow</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#how" className="hover:text-slate-900">How it works</a>
            <Link to="/login" className="font-semibold text-slate-900">Log in</Link>
          </nav>
          <Link to="/register" className="btn-primary">Get started free</Link>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary-600/30 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-1.5 text-xs font-semibold text-slate-300 ring-1 ring-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Trusted by 12,000+ savers
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Take control of your money with <span className="text-primary-400">FinanceFlow</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Track income, crush budgets, build an emergency fund, and grow your investments — all in one beautiful dashboard.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/register" className="btn-primary !px-6 !py-3 !text-base">
              Start free today
            </Link>
            <a href="#features" className="btn-secondary !px-6 !py-3 !text-base">
              Explore features
            </a>
          </div>
          <p className="mt-4 text-xs font-medium text-slate-500">Free forever · No credit card required · Cancel anytime</p>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Everything you need to manage your money</h2>
          <p className="mt-3 text-lg text-slate-500">One platform for your income, spending, savings, and investments.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="card p-6 transition hover:shadow-pop">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.7" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How it works</h2>
            <p className="mt-3 text-lg text-slate-500">Get started in three simple steps.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n} className="relative card p-8">
                <span className="text-4xl font-extrabold text-primary-200">{step.n}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <div className="card relative overflow-hidden bg-slate-900 p-12 sm:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-600/30 blur-3xl" />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to take control?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-slate-400">
            Join thousands of people who finally understand where their money goes.
          </p>
          <Link to="/register" className="btn-primary relative mt-8 !px-8 !py-3 !text-base">
            Create your free account
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
          <span className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-600">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
              </svg>
            </span>
            FinanceFlow © {new Date().getFullYear()}
          </span>
          <div className="flex gap-6">
            <Link to="/login" className="hover:text-slate-900">Privacy</Link>
            <Link to="/login" className="hover:text-slate-900">Terms</Link>
            <Link to="/login" className="hover:text-slate-900">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

const currencyFormatterCompact = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

const numberFormatter = new Intl.NumberFormat('en-US')

export function formatMoney(value) {
  return currencyFormatter.format(value)
}

export function formatMoneyCompact(value) {
  return currencyFormatterCompact.format(value)
}

export function formatNumber(value) {
  return numberFormatter.format(value)
}

export function formatPercent(value) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateShort(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function formatMonth(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
  })
}

export function formatMonthYear(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function currentMonthKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function isSameMonth(date, monthKey) {
  return date.slice(0, 7) === monthKey
}

export function daysBetween(startISO, endISO) {
  const ms = new Date(endISO) - new Date(startISO)
  return Math.max(0, Math.ceil(ms / 86400000))
}

export function pct(part, total) {
  if (!total) return 0
  return Math.min(100, (part / total) * 100)
}

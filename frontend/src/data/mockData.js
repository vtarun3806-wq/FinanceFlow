const iso = (offsetDays) => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

const isoMonth = (monthOffset) => {
  const d = new Date()
  d.setMonth(d.getMonth() + monthOffset)
  return d.toISOString().slice(0, 7)
}

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investments',
  'Business',
  'Rental',
  'Gift',
  'Other',
]

export const EXPENSE_CATEGORIES = [
  'Housing',
  'Transportation',
  'Food & Dining',
  'Groceries',
  'Utilities',
  'Healthcare',
  'Entertainment',
  'Shopping',
  'Education',
  'Insurance',
  'Debt',
  'Other',
]

export const CATEGORY_COLORS = {
  Housing: '#4f46e5',
  Transportation: '#0ea5e9',
  'Food & Dining': '#f59e0b',
  Groceries: '#84cc16',
  Utilities: '#14b8a6',
  Healthcare: '#f43f5e',
  Entertainment: '#a855f7',
  Shopping: '#ec4899',
  Education: '#6366f1',
  Insurance: '#64748b',
  Debt: '#ef4444',
  Other: '#94a3b8',
  Salary: '#10b981',
  Freelance: '#22d3ee',
  Investments: '#8b5cf6',
  Business: '#f59e0b',
  Rental: '#06b6d4',
  Gift: '#f472b6',
}

export const userProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  avatarColor: '#4f46e5',
  plan: 'Pro',
  currency: 'USD',
  memberSince: iso(-420),
  monthlyIncomeTarget: 6800,
}

export const incomeTransactions = [
  { id: 101, date: iso(-1), category: 'Salary', source: 'Acme Corp — monthly salary', amount: 5200, account: 'Checking' },
  { id: 102, date: iso(-3), category: 'Freelance', source: 'Freelance — UI design project', amount: 1200, account: 'Checking' },
  { id: 103, date: iso(-6), category: 'Investments', source: 'Dividend payout — Vanguard', amount: 184.5, account: 'Investment' },
  { id: 104, date: iso(-9), category: 'Rental', source: 'Apartment rent — June', amount: 950, account: 'Checking' },
  { id: 105, date: iso(-14), category: 'Freelance', source: 'Freelance — brand consultation', amount: 650, account: 'Checking' },
  { id: 106, date: iso(-31), category: 'Salary', source: 'Acme Corp — monthly salary', amount: 5200, account: 'Checking' },
  { id: 107, date: iso(-33), category: 'Business', source: 'Etsy shop revenue', amount: 340, account: 'Savings' },
  { id: 108, date: iso(-40), category: 'Gift', source: 'Birthday gift', amount: 100, account: 'Checking' },
]

export const expenseTransactions = [
  { id: 201, date: iso(-1), category: 'Food & Dining', merchant: 'Blue Door Bistro', description: 'Dinner with friends', amount: 86.4, account: 'Checking' },
  { id: 202, date: iso(-2), category: 'Groceries', merchant: 'Whole Foods', description: 'Weekly groceries', amount: 142.75, account: 'Checking' },
  { id: 203, date: iso(-3), category: 'Transportation', merchant: 'Shell', description: 'Fuel refill', amount: 48.2, account: 'Checking' },
  { id: 204, date: iso(-4), category: 'Utilities', merchant: 'City Power Co.', description: 'Electricity bill', amount: 96.3, account: 'Checking' },
  { id: 205, date: iso(-5), category: 'Entertainment', merchant: 'Netflix', description: 'Monthly subscription', amount: 15.99, account: 'Checking' },
  { id: 206, date: iso(-6), category: 'Shopping', merchant: 'Amazon', description: 'Home office supplies', amount: 67.45, account: 'Checking' },
  { id: 207, date: iso(-8), category: 'Housing', merchant: 'Greenway Apartments', description: 'Monthly rent', amount: 1600, account: 'Checking' },
  { id: 208, date: iso(-9), category: 'Healthcare', merchant: 'City Pharmacy', description: 'Prescription refill', amount: 32.5, account: 'Checking' },
  { id: 209, date: iso(-12), category: 'Food & Dining', merchant: 'Cafe Mosaic', description: 'Coffee & brunch', amount: 24.6, account: 'Checking' },
  { id: 210, date: iso(-15), category: 'Insurance', merchant: 'HealthPlus', description: 'Health insurance premium', amount: 210, account: 'Checking' },
  { id: 211, date: iso(-18), category: 'Groceries', merchant: 'Trader Joe\'s', description: 'Groceries', amount: 118.9, account: 'Checking' },
  { id: 212, date: iso(-20), category: 'Education', merchant: 'Udemy', description: 'React course', amount: 89.99, account: 'Checking' },
  { id: 213, date: iso(-22), category: 'Transportation', merchant: 'Uber', description: 'Airport ride', amount: 34.2, account: 'Checking' },
  { id: 214, date: iso(-25), category: 'Entertainment', merchant: 'Spotify', description: 'Monthly subscription', amount: 9.99, account: 'Checking' },
  { id: 215, date: iso(-28), category: 'Debt', merchant: 'Chase Bank', description: 'Credit card payment', amount: 450, account: 'Credit Card' },
  { id: 216, date: iso(-30), category: 'Shopping', merchant: 'Target', description: 'Household items', amount: 58.3, account: 'Checking' },
]

export const budgets = [
  { id: 1, category: 'Housing', monthlyLimit: 1800, spent: 1600 },
  { id: 2, category: 'Groceries', monthlyLimit: 500, spent: 261.65 },
  { id: 3, category: 'Food & Dining', monthlyLimit: 300, spent: 111 },
  { id: 4, category: 'Transportation', monthlyLimit: 200, spent: 82.4 },
  { id: 5, category: 'Utilities', monthlyLimit: 250, spent: 96.3 },
  { id: 6, category: 'Entertainment', monthlyLimit: 120, spent: 25.98 },
  { id: 7, category: 'Shopping', monthlyLimit: 200, spent: 125.75 },
  { id: 8, category: 'Healthcare', monthlyLimit: 150, spent: 32.5 },
]

export const emergencyFund = {
  targetAmount: 20000,
  savedAmount: 14500,
  monthlyContribution: 500,
  contributions: [
    { id: 1, date: iso(-30), amount: 500, source: 'Auto-transfer' },
    { id: 2, date: iso(-60), amount: 500, source: 'Auto-transfer' },
    { id: 3, date: iso(-90), amount: 1000, source: 'One-time deposit' },
    { id: 4, date: iso(-120), amount: 500, source: 'Auto-transfer' },
    { id: 5, date: iso(-150), amount: 500, source: 'Auto-transfer' },
    { id: 6, date: iso(-180), amount: 1000, source: 'Bonus deposit' },
  ],
  milestones: [
    { label: '1 month of expenses', amount: 5000, reached: true },
    { label: '3 months of expenses', amount: 12000, reached: true },
    { label: '6 months of expenses', amount: 20000, reached: false },
  ],
}

export const investments = {
  totalValue: 42580.35,
  investedAmount: 35000,
  totalReturn: 7580.35,
  totalReturnPct: 21.66,
  monthlyContributions: 600,
  accounts: [
    { id: 1, name: 'Retirement 401(k)', type: '401(k)', balance: 22480.5, returnPct: 18.2 },
    { id: 2, name: 'Index Fund', type: 'Brokerage', balance: 12840.2, returnPct: 26.4 },
    { id: 3, name: 'Crypto Portfolio', type: 'Crypto', balance: 3760.65, returnPct: -4.2 },
    { id: 4, name: 'Roth IRA', type: 'IRA', balance: 3499, returnPct: 12.8 },
  ],
  holdings: [
    { id: 1, symbol: 'VTSAX', name: 'Vanguard Total Stock', type: 'Index Fund', shares: 84.2, price: 118.32, invested: 8900, value: 9962.54 },
    { id: 2, symbol: 'VOO', name: 'Vanguard S&P 500 ETF', type: 'ETF', shares: 42, price: 512.4, invested: 19300, value: 21520.8 },
    { id: 3, symbol: 'BTC', name: 'Bitcoin', type: 'Crypto', shares: 0.084, price: 44769.64, invested: 4100, value: 3760.65 },
    { id: 4, symbol: 'QQQ', name: 'Invesco QQQ', type: 'ETF', shares: 20, price: 480.1, invested: 8700, value: 9602 },
    { id: 5, symbol: 'BND', name: 'Vanguard Total Bond', type: 'Bond Fund', shares: 60, price: 72.3, invested: 4200, value: 4338 },
    { id: 6, symbol: 'REIT', name: 'Real Estate Trust', type: 'REIT', shares: 25, price: 78.9, invested: 2150, value: 1972.5 },
  ],
  transactions: [
    { id: 1, date: iso(-5), type: 'BUY', symbol: 'VOO', shares: 3, price: 512.4, amount: 1537.2 },
    { id: 2, date: iso(-12), type: 'BUY', symbol: 'BTC', shares: 0.01, price: 44800, amount: 448 },
    { id: 3, date: iso(-20), type: 'BUY', symbol: 'QQQ', shares: 2, price: 478.5, amount: 957 },
    { id: 4, date: iso(-27), type: 'SELL', symbol: 'BND', shares: 5, price: 73.1, amount: 365.5 },
    { id: 5, date: iso(-34), type: 'DIVIDEND', symbol: 'VTSAX', shares: 0, price: 0, amount: 86.2 },
    { id: 6, date: iso(-40), type: 'BUY', symbol: 'VOO', shares: 2, price: 508.9, amount: 1017.8 },
  ],
}

export const savingsGoals = [
  { id: 1, name: 'Vacation to Italy', emoji: '✈️', targetAmount: 5000, savedAmount: 3200, targetDate: iso(180), monthlyContribution: 300, color: '#4f46e5' },
  { id: 2, name: 'New Laptop', emoji: '💻', targetAmount: 2400, savedAmount: 2400, targetDate: iso(30), monthlyContribution: 400, color: '#10b981' },
  { id: 3, name: 'House Down Payment', emoji: '🏠', targetAmount: 60000, savedAmount: 18500, targetDate: iso(720), monthlyContribution: 1500, color: '#f59e0b' },
  { id: 4, name: 'Emergency Cushion', emoji: '🛟', targetAmount: 10000, savedAmount: 6200, targetDate: iso(300), monthlyContribution: 400, color: '#0ea5e9' },
]

export const monthlySeries = (() => {
  const months = []
  const expense = [3240, 3180, 3350, 3120, 3440, 3290, 3010, 2980, 3420, 3280, 2950, 3215]
  const income = [6100, 6200, 5900, 6400, 6300, 6600, 6100, 6800, 6550, 7000, 6900, 7185]
  for (let i = 11; i >= 0; i -= 1) {
    const idx = 11 - i
    months.push({
      label: isoMonth(-i),
      income: income[idx],
      expenses: expense[idx],
      savings: income[idx] - expense[idx],
    })
  }
  return months
})()

export const expenseByCategory = [
  { category: 'Housing', amount: 1600 },
  { category: 'Groceries', amount: 261.65 },
  { category: 'Debt', amount: 450 },
  { category: 'Insurance', amount: 210 },
  { category: 'Food & Dining', amount: 111 },
  { category: 'Shopping', amount: 125.75 },
  { category: 'Utilities', amount: 96.3 },
  { category: 'Transportation', amount: 82.4 },
  { category: 'Entertainment', amount: 25.98 },
  { category: 'Healthcare', amount: 32.5 },
  { category: 'Education', amount: 89.99 },
]

export const netWorthSeries = [
  { label: isoMonth(-11), value: 51200 },
  { label: isoMonth(-10), value: 53300 },
  { label: isoMonth(-9), value: 54800 },
  { label: isoMonth(-8), value: 57100 },
  { label: isoMonth(-7), value: 55900 },
  { label: isoMonth(-6), value: 59600 },
  { label: isoMonth(-5), value: 62800 },
  { label: isoMonth(-4), value: 64100 },
  { label: isoMonth(-3), value: 67300 },
  { label: isoMonth(-2), value: 70900 },
  { label: isoMonth(-1), value: 73800 },
  { label: isoMonth(0), value: 76540 },
]

export const accounts = [
  { id: 1, name: 'Checking', type: 'Checking', balance: 4230.15, color: '#4f46e5' },
  { id: 2, name: 'Savings', type: 'Savings', balance: 18400, color: '#10b981' },
  { id: 3, name: 'Investment', type: 'Investment', balance: 42580.35, color: '#8b5cf6' },
  { id: 4, name: 'Credit Card', type: 'Credit', balance: -1250.4, color: '#f43f5e' },
]

export function computeDashboardTotals() {
  const month = isoMonth(0)
  const monthIncome = incomeTransactions
    .filter((t) => t.date.slice(0, 7) === month)
    .reduce((sum, t) => sum + t.amount, 0)
  const monthExpenses = expenseTransactions
    .filter((t) => t.date.slice(0, 7) === month)
    .reduce((sum, t) => sum + t.amount, 0)
  const totalSpent = expenseTransactions.reduce((s, t) => s + t.amount, 0)
  const totalIncome = incomeTransactions.reduce((s, t) => s + t.amount, 0)
  return {
    monthIncome,
    monthExpenses,
    net: monthIncome - monthExpenses,
    savingsRate: Math.round(((monthIncome - monthExpenses) / monthIncome) * 100),
    totalSpent,
    totalIncome,
  }
}

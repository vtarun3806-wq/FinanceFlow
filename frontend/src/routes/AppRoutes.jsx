import { Routes, Route } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import AuthLayout from '../components/layout/AuthLayout.jsx'
import Landing from '../pages/Landing.jsx'
import Login from '../pages/auth/Login.jsx'
import Register from '../pages/auth/Register.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import Income from '../pages/Income.jsx'
import Expenses from '../pages/Expenses.jsx'
import Budgets from '../pages/Budgets.jsx'
import BudgetDetail from '../pages/BudgetDetail.jsx'
import EmergencyFund from '../pages/EmergencyFund.jsx'
import Investments from '../pages/Investments.jsx'
import SavingsGoals from '../pages/SavingsGoals.jsx'
import Reports from '../pages/Reports.jsx'
import Profile from '../pages/Profile.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/income" element={<Income />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/budgets/:id" element={<BudgetDetail />} />
        <Route path="/emergency-fund" element={<EmergencyFund />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/savings-goals" element={<SavingsGoals />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

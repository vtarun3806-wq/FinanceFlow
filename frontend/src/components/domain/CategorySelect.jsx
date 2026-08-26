import Select from '../ui/Select.jsx'
import { CATEGORY_COLORS, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../data/mockData.js'

export default function CategorySelect({ type, ...props }) {
  const options = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  return (
    <Select {...props}>
      <option value="">Select a category</option>
      {options.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </Select>
  )
}

export function CategoryDot({ category }) {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
      style={{ backgroundColor: `${CATEGORY_COLORS[category] || '#94a3b8'}1f`, color: CATEGORY_COLORS[category] || '#94a3b8' }}
    >
      <span className="text-sm font-bold">{category[0]}</span>
    </span>
  )
}

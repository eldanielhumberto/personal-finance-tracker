
export type TransactionType = 'income' | 'expense'

export const CATEGORIES = [
  'Salary',
  'Freelance',
  'Housing',
  'Groceries',
  'Dining',
  'Transport',
  'Entertainment',
  'Utilities',
] as const

export type Category = (typeof CATEGORIES)[number]

export const INCOME_CATEGORIES: Category[] = ['Salary', 'Freelance']
export const EXPENSE_CATEGORIES: Category[] = CATEGORIES.filter(
  (c) => !INCOME_CATEGORIES.includes(c),
)

export type Transaction = {
  id: string
  description: string
  category: Category
  type: TransactionType
  amount: number
  date: string
}

export const MONTHS = [
  'July 2026',
  'August 2026',
  'September 2026',
  'October 2026',
  'November 2026',
  'December 2026',
] as const

export const CASHFLOW = [
  { month: 'Jul', income: 6800, expenses: 4920 },
  { month: 'Aug', income: 7150, expenses: 5310 },
  { month: 'Sep', income: 6800, expenses: 4480 },
  { month: 'Oct', income: 7900, expenses: 5640 },
  { month: 'Nov', income: 7200, expenses: 6210 },
  { month: 'Dec', income: 8450, expenses: 5186 },
]

export const BUDGETS: { category: Category; limit: number }[] = [
  { category: 'Housing', limit: 2200 },
  { category: 'Groceries', limit: 650 },
  { category: 'Dining', limit: 300 },
  { category: 'Transport', limit: 250 },
  { category: 'Entertainment', limit: 200 },
]

export const SAMPLE_TRANSACTIONS: Transaction[] = [
  { id: 't1', description: 'Acme Corp — Payroll', category: 'Salary', type: 'income', amount: 6200, date: '2026-12-12' },
  { id: 't2', description: 'Whole Foods Market', category: 'Groceries', type: 'expense', amount: 142.36, date: '2026-12-11' },
  { id: 't3', description: 'Metro Card Reload', category: 'Transport', type: 'expense', amount: 64, date: '2026-12-10' },
  { id: 't4', description: 'Northbeam — Design retainer', category: 'Freelance', type: 'income', amount: 2250, date: '2026-12-09' },
  { id: 't5', description: 'Osteria Fina', category: 'Dining', type: 'expense', amount: 118.5, date: '2026-12-08' },
  { id: 't6', description: 'Con Edison', category: 'Utilities', type: 'expense', amount: 96.12, date: '2026-12-06' },
  { id: 't7', description: 'Film Forum tickets', category: 'Entertainment', type: 'expense', amount: 48, date: '2026-12-05' },
  { id: 't8', description: 'December rent', category: 'Housing', type: 'expense', amount: 2150, date: '2026-12-01' },
  { id: 't9', description: 'Trader Joe’s', category: 'Groceries', type: 'expense', amount: 87.9, date: '2026-12-01' },
  { id: 't10', description: 'Blue Bottle Coffee', category: 'Dining', type: 'expense', amount: 214.6, date: '2026-12-03' },
  { id: 't11', description: 'Spotify + Netflix', category: 'Entertainment', type: 'expense', amount: 189.0, date: '2026-12-02' },
]

// TODO: This should change with current position
const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
})

export function formatCurrency(value: number) {
  return currency.format(value)
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

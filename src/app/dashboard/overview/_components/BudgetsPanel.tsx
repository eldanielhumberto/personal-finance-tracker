
import { formatCurrency, type Budget, type Transaction } from '@/lib/finance-data'
import { cn } from '@/lib/utils'

export function BudgetsPanel({
  transactions,
  budgets,
  className,
}: {
  transactions: Transaction[]
  budgets: Budget[]
  className?: string
}) {
  const rows = budgets.map((b) => {
    const spent = transactions
      .filter((t) => t.type === 'expense' && t.category === b.category)
      .reduce((s, t) => s + t.amount, 0)
    return { ...b, spent, pct: b.limit ? (spent / b.limit) * 100 : 0 }
  })
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0)
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0)

  return (
    <section className={cn('flex flex-col gap-5 rounded-lg border border-border bg-card p-5', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">Monthly Category Budgets</h2>
          <p className="text-xs text-muted-foreground">Resets on the 1st</p>
        </div>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {formatCurrency(totalSpent)} / {formatCurrency(totalLimit)}
        </span>
      </div>
      <ul className="flex flex-col gap-4">
        {rows.map((r) => {
          const over = r.spent > r.limit
          return (
            <li key={r.category} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span>{r.category}</span>
                <span className="font-mono text-xs tabular-nums">
                  <span className={over ? 'text-expense' : 'text-foreground'}>{formatCurrency(r.spent)}</span>
                  <span className="text-muted-foreground"> / {formatCurrency(r.limit)}</span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${r.category} budget`}
                aria-valuemin={0}
                aria-valuemax={r.limit}
                aria-valuenow={Math.round(r.spent)}
                aria-valuetext={`${Math.round(r.pct)}% used${over ? ', over budget' : ''}`}
                className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
              >
                <div
                  className={cn('h-full rounded-full transition-all', over ? 'bg-expense' : 'bg-income')}
                  style={{ width: `${Math.min(r.pct, 100)}%` }}
                />
              </div>
              {over && (
                <span className="text-xs text-expense">
                  Over by <span className="font-mono tabular-nums">{formatCurrency(r.spent - r.limit)}</span>
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}


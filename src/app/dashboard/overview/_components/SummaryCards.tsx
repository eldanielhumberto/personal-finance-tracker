import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { formatCurrency } from '@/lib/finance-data'
import { cn } from '@/lib/utils'

export function SummaryCards({
  balance,
  income,
  expenses,
  empty,
}: {
  balance: number
  income: number
  expenses: number
  empty: boolean
}) {
  const cards = [
    { label: 'Total Balance', value: balance, tone: 'text-foreground', note: empty ? 'No activity yet' : 'Across 3 accounts' },
    { label: 'Monthly Income', value: income, tone: 'text-income', trend: empty ? null : { up: true, text: '+17.4% vs Nov' } },
    { label: 'Monthly Expenses', value: expenses, tone: 'text-expense', trend: empty ? null : { up: false, text: '−16.5% vs Nov' } },
  ]

  return (
    <section aria-label="Monthly summary" className="grid gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <div key={c.label} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
          <span className="text-sm text-muted-foreground">{c.label}</span>
          <span className={cn('font-mono text-2xl font-medium tracking-tight tabular-nums', c.tone)}>
            {formatCurrency(c.value)}
          </span>
          {'trend' in c && c.trend ? (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              {c.trend.up ? (
                <ArrowUpRight className="size-3.5 text-income" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="size-3.5 text-income" aria-hidden="true" />
              )}
              <span className="tabular-nums">{c.trend.text}</span>
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">{c.note ?? 'No activity yet'}</span>
          )}
        </div>
      ))}
    </section>
  )
}


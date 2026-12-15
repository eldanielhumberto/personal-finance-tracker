
import { CASHFLOW, formatCurrency } from '@/lib/finance-data'

const max = Math.max(...CASHFLOW.flatMap((d) => [d.income, d.expenses]))

export function DashboardMockup() {
  return (
    <figure
      aria-label="Preview of the Ledgerly dashboard"
      className="w-full max-w-5xl overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-4 text-xs text-muted-foreground">Overview · December 2026</span>
      </div>
      <div className="grid gap-4 bg-background p-4 md:p-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            ['Total balance', formatCurrency(24318.42), 'text-foreground'],
            ['Income', formatCurrency(8450), 'text-income'],
            ['Expenses', formatCurrency(5186.24), 'text-expense'],
          ].map(([label, value, tone]) => (
            <div key={label} className="flex flex-col gap-1 rounded-md border border-border bg-card p-3 md:p-4">
              <span className="text-[11px] text-muted-foreground md:text-xs">{label}</span>
              <span className={`font-mono text-sm font-medium tabular-nums md:text-xl ${tone}`}>{value}</span>
            </div>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-5">
          <div className="flex flex-col gap-4 rounded-md border border-border bg-card p-4 md:col-span-3">
            <span className="text-xs text-muted-foreground">Income vs. expenses</span>
            <div className="flex h-32 items-end justify-between gap-2" aria-hidden="true">
              {CASHFLOW.map((d) => (
                <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-28 w-full items-end justify-center gap-1">
                    <span className="w-2.5 rounded-t-xs bg-income" style={{ height: `${(d.income / max) * 100}%` }} />
                    <span className="w-2.5 rounded-t-xs bg-expense" style={{ height: `${(d.expenses / max) * 100}%` }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{d.month}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden flex-col gap-3 rounded-md border border-border bg-card p-4 md:col-span-2 md:flex">
            <span className="text-xs text-muted-foreground">Budgets</span>
            {[
              ['Housing', 98, 'bg-income'],
              ['Groceries', 71, 'bg-income'],
              ['Dining', 111, 'bg-expense'],
              ['Transport', 26, 'bg-income'],
            ].map(([name, pct, color]) => (
              <div key={name as string} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span>{name}</span>
                  <span className="font-mono tabular-nums text-muted-foreground">{pct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted">
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(Number(pct), 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  )
}

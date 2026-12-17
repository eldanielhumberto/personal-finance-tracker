
'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { CASHFLOW } from '@/lib/finance-data';
import { cn } from '@/lib/utils';

const config = {
  income: { label: 'Income', color: 'var(--income)' },
  expenses: { label: 'Expenses', color: 'var(--expense)' },
} satisfies ChartConfig

export function CashflowChart({ empty, className }: { empty: boolean; className?: string }) {
  const data = empty ? CASHFLOW.map((d) => ({ ...d, income: 0, expenses: 0 })) : CASHFLOW

  return (
    <section className={cn('flex flex-col gap-4 rounded-lg border border-border bg-card p-5', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">Income vs. Expenses</h2>
          <p className="text-xs text-muted-foreground">Last 6 months</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-income" aria-hidden="true" /> Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-expense" aria-hidden="true" /> Expenses
          </span>
        </div>
      </div>
      <ChartContainer config={config} className="aspect-auto h-64 w-full">
        <BarChart data={data} barGap={4} margin={{ left: -8, right: 0, top: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(v: number) => `$${v / 1000}k`}
          />
          <ChartTooltip cursor={{ fill: 'var(--muted)' }} content={<ChartTooltipContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={[3, 3, 0, 0]} maxBarSize={18} />
          <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[3, 3, 0, 0]} maxBarSize={18} />
        </BarChart>
      </ChartContainer>
    </section>
  )
}

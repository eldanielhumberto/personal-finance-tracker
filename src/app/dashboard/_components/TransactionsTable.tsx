'use client'

import { useMemo, useState } from 'react'
import { Inbox, Search, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CATEGORIES, formatCurrency, formatDate, type Transaction } from '@/lib/finance-data'
import { cn } from '@/lib/utils'

type TypeFilter = 'all' | 'income' | 'expense'

export function TransactionsTable({
  transactions,
  title = 'Recent Transactions',
}: {
  transactions: Transaction[]
  title?: string
}) {
  const [type, setType] = useState<TypeFilter>('all')
  const [category, setCategory] = useState<string>('all')
  const [query, setQuery] = useState('')

  const rows = useMemo(
    () =>
      transactions
        .filter((t) => type === 'all' || t.type === type)
        .filter((t) => category === 'all' || t.category === category)
        .filter((t) => t.description.toLowerCase().includes(query.trim().toLowerCase()))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [transactions, type, category, query],
  )

  const isFiltered = type !== 'all' || category !== 'all' || query !== ''

  return (
    <section className="flex flex-col rounded-lg border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-sm font-medium">{title}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div role="radiogroup" aria-label="Filter by type" className="flex rounded-md bg-muted p-0.5">
            {(['all', 'income', 'expense'] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={type === t}
                onClick={() => setType(t)}
                className={cn(
                  'rounded-sm px-2.5 py-1 text-xs font-medium capitalize transition-colors',
                  type === t ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Select value={category} onValueChange={(v) => setCategory(v ?? 'all')}>
            <SelectTrigger size="sm" className="w-36" aria-label="Filter by category">
              <SelectValue>{(v: string) => (v === 'all' ? 'All categories' : v)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search transactions"
              className="h-7 w-40 pl-7 text-sm"
            />
          </div>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState filtered={isFiltered && transactions.length > 0} onClear={() => { setType('all'); setCategory('all'); setQuery('') }} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th scope="col" className="px-4 py-2.5 font-medium">Description</th>
                <th scope="col" className="px-4 py-2.5 font-medium">Category</th>
                <th scope="col" className="px-4 py-2.5 font-medium">Date</th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">Amount</th>
                <th scope="col" className="w-12 px-4 py-2.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} className="group border-b border-border last:border-0 hover:bg-background">
                  <td className="max-w-64 truncate px-4 py-3 font-medium">{t.description}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 text-xs whitespace-nowrap',
                        t.type === 'income'
                          ? 'border-income/20 bg-income-soft text-income'
                          : 'border-border bg-background text-muted-foreground',
                      )}
                    >
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-muted-foreground tabular-nums">{formatDate(t.date)}</td>
                  <td
                    className={cn(
                      'px-4 py-3 text-right font-mono whitespace-nowrap tabular-nums',
                      t.type === 'income' ? 'text-income' : 'text-expense',
                    )}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete ${t.description}`}
                      className="text-muted-foreground opacity-100 hover:text-expense md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                    >
                      <Trash2 />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

function EmptyState({
  filtered,
  onClear,
}: {
  filtered: boolean
  onClear: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <span className="flex size-10 items-center justify-center rounded-md border border-border bg-background">
        <Inbox className="size-5 text-muted-foreground" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="font-medium">{filtered ? 'No matching transactions' : 'No transactions yet'}</p>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          {filtered
            ? 'Try a different type, category, or search term.'
            : 'Add your first income or expense to start seeing your cash flow.'}
        </p>
      </div>
      {filtered ? (
        <Button variant="outline" onClick={onClear}>Clear filters</Button>
      ) : null}
    </div>
  )
}


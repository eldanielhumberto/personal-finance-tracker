'use client';

import { ArrowLeftRight, ChevronLeft, ChevronRight, LayoutGrid, PieChart, Plus, Tags } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/logo"
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PropsWithChildren, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type Section = 'overview' | 'transactions' | 'budgets' | 'categories'

export const NAV: { id: Section; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'budgets', label: 'Budgets', icon: PieChart },
  { id: 'categories', label: 'Categories', icon: Tags },
]

export default function layout({ children }: PropsWithChildren) {
  const pathname = usePathname().split("/").at(-1);
  const [open, setOpen] = useState(false)
  const router = useRouter();

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-11.25 hidden w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="flex h-14 items-center border-b border-sidebar-border px-4">
          <Logo />
        </div>
        <nav aria-label="Dashboard" className="flex flex-1 flex-col gap-0.5 p-2">
          {NAV.map(({ id, label, icon: Icon }) => {
            const isActive = pathname === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => router.push(`/dashboard/${id}`)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors hover:cursor-pointer',
                  isActive
                    ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            )
          })}
        </nav>
        <div className="flex items-center gap-2.5 border-t border-sidebar-border p-3">
          <Avatar className="size-7">
            <AvatarFallback className="text-xs">JL</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">Jordan Lee</span>
            <span className="truncate text-xs text-muted-foreground">jordan@ledgerly.app</span>
          </div>
        </div>
      </aside>
      <main className="w-full">
        <header className="sticky z-40 flex h-14 items-center justify-between gap-3 border-b border-border bg-card px-4 md:px-6">
          <div className="flex items-center rounded-md border border-border">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Previous month"
            >
              <ChevronLeft />
            </Button>
            <span className="min-w-28 text-center text-sm font-medium tabular-nums" aria-live="polite">
              December 2026
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Next month"
            >
              <ChevronRight />
            </Button>
          </div>
          <p className="text-sm opacity-60">
            Clarity for your money, peace for your mind.
          </p>
          <Dialog
            open={open}
            onOpenChange={(o) => {
              setOpen(o)
            }}
          >
            <DialogTrigger render={<Button />}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              Add Transaction
            </DialogTrigger>
            <DialogContent className="gap-5 rounded-lg p-6 ring-border sm:max-w-md">
              <DialogHeader>
                <DialogTitle>New transaction</DialogTitle>
                <DialogDescription>Log an income or expense for this month.</DialogDescription>
              </DialogHeader>
              <form noValidate className="flex flex-col gap-4">
                <div role="radiogroup" aria-label="Transaction type" className="grid grid-cols-2 rounded-md bg-muted p-0.5">
                  {(['expense', 'income'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input id="amount" name="amount" type="number" inputMode="decimal" min="0" step="0.01" placeholder="0.00" className="h-9 font-mono tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" name="date" type="date" className="h-9" />
                  </div>
                </div>

                {/*   <Label id="category-label">Category</Label> */}
                {/*   <Select value={category} onValueChange={(v) => setCategory(v as Category | null)}> */}
                {/*     <SelectTrigger className="h-9 w-full" aria-labelledby="category-label"> */}
                {/*       <SelectValue placeholder="Select a category" /> */}
                {/*     </SelectTrigger> */}
                {/*     <SelectContent> */}
                {/*       {categories.map((c) => ( */}
                {/*         <SelectItem key={c} value={c}>{c}</SelectItem> */}
                {/*       ))} */}
                {/*     </SelectContent> */}
                {/*   </Select> */}
                {/* </div> */}

                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" name="description" maxLength={80} placeholder="e.g. Whole Foods Market" className="h-9" />
                </div>

                {/* {error && ( */}
                {/*   <p role="alert" className="text-xs text-destructive">{error}</p> */}
                {/* )} */}
                {/**/}

                <DialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0 pt-2">
                  <DialogClose render={<Button variant="outline" type="button" />}>Cancel</DialogClose>
                  <Button type="submit">Save transaction</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </header>
        {children}
      </main>
    </div>
  )
}


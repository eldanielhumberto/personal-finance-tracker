'use client';

import { ArrowLeftRight, LayoutGrid, PieChart, Tags } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/logo"
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PropsWithChildren } from "react";

export type Section = 'overview' | 'transactions' | 'budgets' | 'categories'

export const NAV: { id: Section; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'budgets', label: 'Budgets', icon: PieChart },
  { id: 'categories', label: 'Categories', icon: Tags },
]

export default function layout({ children }: PropsWithChildren) {
  const pathname = usePathname().split("/").at(-1);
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
      {children}
    </div>
  )
}


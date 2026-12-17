'use client';

import { BUDGETS, SAMPLE_TRANSACTIONS } from "@/lib/finance-data";
import { TransactionsTable } from "../_components/TransactionsTable";
import { SummaryCards } from "./_components/SummaryCards";
import { CashflowChart } from "./_components/CashFlowChart";
import { BudgetsPanel } from "./_components/BudgetsPanel";

export default function page() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">Your money in December 2026</p>
      </div>
      <SummaryCards balance={100} expenses={100} income={100} empty={false} />
      <div className="grid gap-4 lg:grid-cols-4">
        <CashflowChart className="lg:col-span-3 w-full" empty={false} />
        <BudgetsPanel transactions={SAMPLE_TRANSACTIONS} budgets={BUDGETS} />
      </div>
      <TransactionsTable transactions={SAMPLE_TRANSACTIONS} />
    </div>
  )
}


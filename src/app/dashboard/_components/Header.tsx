import AddTransactionDialog from "./AddTransactionDialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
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
      <AddTransactionDialog />
    </header>
  )
}


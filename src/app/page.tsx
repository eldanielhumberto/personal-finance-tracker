import Navbar from "./_components/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { DashboardMockup } from "./_components/DashboardMock";
import { Logo } from "./_components/Logo";

export default function Home() {
  return (
    <main className="flex flex-col h-dvh">
      <Navbar />

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 pt-20 pb-24 md:pt-28">
        <div className="flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Budgets that reset themselves every month
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tighter md:text-6xl">
            Know where every dollar went.
          </h1>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            PFT is a quiet, precise ledger for your personal money. Log transactions in seconds,
            set monthly limits, and read your cash flow at a glance.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Button size="lg" className="h-10 px-4">
              Start tracking free
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="ghost" className="h-10 px-4">
              View live demo
            </Button>
          </div>
        </div>
        <DashboardMockup />
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo className="text-foreground" />
          <p>{'© 2026 Ledgerly. Built for people who read their statements.'}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

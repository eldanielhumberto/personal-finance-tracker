import { buttonVariants } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { cn } from '@/lib/utils'

import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found — PFT',
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-background font-sans text-foreground">
      <header className="flex h-16 items-center border-b border-border px-6">
        <Link href="/" aria-label="Ledgerly home">
          <Logo />
        </Link>
      </header>

      <section className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-md flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-sm text-expense">Error 404</p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
              This page doesn&apos;t balance.
            </h1>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              We checked every entry and couldn&apos;t find the page you asked for. It may have
              moved, or the link may be wrong.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/" className={cn(buttonVariants(), 'gap-2')}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to PFT
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

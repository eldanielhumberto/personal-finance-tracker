import {cn} from '@/lib/utils'

export function Logo({className}: { className?: string }) {
    return (
        <span className={cn('flex items-center gap-2 text-sm font-semibold tracking-tight', className)}>
      <span
          aria-hidden="true"
          className="flex size-6 items-end justify-center gap-0.5 rounded-md bg-foreground p-1"
      >
        <span className="h-1.5 w-1 rounded-xs bg-background"/>
        <span className="h-3 w-1 rounded-xs bg-background"/>
        <span className="h-2 w-1 rounded-xs bg-primary"/>
      </span>
      PFT
    </span>
    )
}

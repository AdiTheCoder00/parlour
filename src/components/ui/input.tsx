import * as React from 'react'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-[2px] border border-line bg-transparent px-3 py-2 text-sm text-ink shadow-none outline-none transition-colors',
        'placeholder:text-muted-foreground/70',
        'focus-visible:border-rose focus-visible:ring-2 focus-visible:ring-rose/30',
        'aria-[invalid=true]:border-rose aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-rose/25',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Input }

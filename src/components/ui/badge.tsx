import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border text-[0.7rem] font-normal tracking-[0.14em] uppercase transition-colors [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'border-line bg-surface text-muted-foreground',
        plain: 'border-transparent bg-transparent text-muted-foreground px-0',
        rose: 'border-rose/30 bg-tint text-ink',
        onDark: 'border-white/25 bg-transparent text-[#cdb2bd]',
      },
      size: {
        default: 'px-3.5 py-1.5',
        sm: 'px-2.5 py-1 text-[0.6rem]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'span'
  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

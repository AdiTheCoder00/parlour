import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] text-[0.83rem] font-medium tracking-[0.03em] transition-colors duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
  {
    variants: {
      variant: {
        default: 'bg-rose text-white hover:bg-[var(--rose-deep)]',
        outline: 'border border-ink bg-transparent text-ink hover:bg-ink hover:text-white',
        quiet: 'border border-line bg-transparent text-ink hover:border-rose hover:text-rose',
        onDark: 'bg-tint text-ink hover:bg-white',
        darkOutline: 'border border-white/30 bg-transparent text-paper hover:border-tint hover:text-tint',
        instagram: 'border border-line bg-transparent text-ink hover:border-rose hover:text-rose',
      },
      size: {
        default: 'h-12 px-6',
        sm: 'h-10 px-4 text-[0.78rem]',
        lg: 'h-12 px-7',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

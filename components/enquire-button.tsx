import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

export const enquireVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap transition-[transform,background-color,color] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  {
    variants: {
      variant: {
        solid: 'bg-primary text-primary-foreground hover:bg-primary/80',
        outline:
          'border border-foreground bg-background text-foreground hover:bg-muted',
      },
      size: {
        default: 'h-12 px-7 text-base',
        sm: 'h-10 px-4 text-sm',
      },
    },
    defaultVariants: { variant: 'solid', size: 'default' },
  },
)

type EnquireButtonProps = Omit<React.ComponentProps<'a'>, 'href'> &
  VariantProps<typeof enquireVariants> & { href?: string }

export function EnquireButton({
  size,
  variant,
  href = '#enquire',
  className,
  children = 'Enquire',
  ...props
}: EnquireButtonProps) {
  return (
    <a
      href={href}
      className={cn(enquireVariants({ size, variant }), className)}
      {...props}
    >
      {children}
    </a>
  )
}

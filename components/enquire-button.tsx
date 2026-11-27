import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

export const enquireVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-medium whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  {
    variants: {
      size: {
        default: 'h-12 px-7 text-base',
        sm: 'h-10 px-4 text-sm',
      },
    },
    defaultVariants: { size: 'default' },
  },
)

type EnquireButtonProps = Omit<React.ComponentProps<'a'>, 'href'> &
  VariantProps<typeof enquireVariants> & { href?: string }

export function EnquireButton({
  size,
  href = '#enquire',
  className,
  children = 'Enquire',
  ...props
}: EnquireButtonProps) {
  return (
    <a
      href={href}
      className={cn(enquireVariants({ size }), className)}
      {...props}
    >
      {children}
    </a>
  )
}

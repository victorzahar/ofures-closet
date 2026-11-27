import { cn } from '@/lib/utils'

const wordmarkClass =
  'font-display text-[22px] font-semibold leading-none tracking-normal text-foreground lg:text-[28px]'

export function Wordmark({
  href,
  className,
}: {
  href?: string
  className?: string
}) {
  if (href) {
    return (
      <a href={href} className={cn(wordmarkClass, className)}>
        Ofure&apos;s Closet
      </a>
    )
  }
  return (
    <span className={cn(wordmarkClass, className)}>
      Ofure&apos;s Closet
    </span>
  )
}

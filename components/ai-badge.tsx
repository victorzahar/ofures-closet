import { cn } from '@/lib/utils'

export function AiBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium leading-none text-white backdrop-blur-sm',
        className,
      )}
    >
      AI-generated illustration
    </span>
  )
}

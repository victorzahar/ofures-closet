import { MessageCircle } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white px-3 pb-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-2xl border border-border bg-background/90 px-4 shadow-sm backdrop-blur">
        <a
          href="#"
          className="text-sm font-medium uppercase tracking-[0.22em] text-foreground"
        >
          Ofure&apos;s Closet
        </a>

        <nav aria-label="Main" className="flex items-center gap-2">
          <a
            href="#enquire"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              'rounded-full px-4 text-sm font-medium',
            )}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Enquire
          </a>
        </nav>
      </div>
    </header>
  )
}

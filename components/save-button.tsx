'use client'

import { Heart } from 'lucide-react'

import { togglePick } from '@/lib/picks'
import { cn } from '@/lib/utils'
import { usePicks } from '@/lib/use-picks'

/**
 * Saves a piece to "My picks" on this phone. It is a reminder for the
 * customer, not a reservation.
 */
export function SaveButton({
  id,
  name,
  className,
}: {
  id: string
  name: string
  className?: string
}) {
  const picks = usePicks()
  const saved = picks.some((pick) => pick.id === id)

  return (
    <button
      type="button"
      onClick={() => togglePick({ id, name })}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from my picks` : `Save ${name} to my picks`}
      title={saved ? 'Saved to my picks' : 'Save to my picks'}
      className={cn(
        'absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-foreground shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        className={cn('size-5 transition', saved && 'fill-rose-600 text-rose-600')}
      />
    </button>
  )
}

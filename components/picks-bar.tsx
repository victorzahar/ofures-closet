'use client'

import { Heart, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { arrivals } from '@/lib/catalogue'
import { CHAT_OPENED_EVENT } from '@/lib/chat-bus'
import { clearPicks, removePick } from '@/lib/picks'
import { whatsappUrl } from '@/lib/shop'
import { cn } from '@/lib/utils'
import { usePicks } from '@/lib/use-picks'

/**
 * The floating "My picks" bar. It lists what the customer saved and turns
 * the whole list into one WhatsApp message. It never says a piece is held,
 * reserved or available.
 */
export function PicksBar() {
  const picks = usePicks()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Two floating panels would cover each other on a phone.
    function onOpenChat() {
      setOpen(false)
    }
    window.addEventListener(CHAT_OPENED_EVENT, onOpenChat)
    return () => window.removeEventListener(CHAT_OPENED_EVENT, onOpenChat)
  }, [])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (picks.length === 0) return null

  const message = [
    "Hello Ofure's Closet, I saved these pieces on your site and would like to ask about them:",
    '',
    ...picks.map((pick) => `- ${pick.name}`),
    '',
    'My size: ',
    'My name: ',
  ].join('\n')

  return (
    <div className="fixed bottom-5 left-3 z-40 sm:left-5">
      {open && (
        <div
          role="dialog"
          aria-label="My picks"
          className="panel-enter panel-enter-picks mb-3 w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-3xl border border-border bg-background shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">My picks</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                Saved on this phone only. Nothing is reserved.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close my picks"
              className="rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <ul className="max-h-64 overflow-y-auto px-2 py-2">
            {picks.map((pick) => {
              const piece = arrivals.find((item) => item.id === pick.id)
              return (
                <li key={pick.id} className="flex items-center gap-3 rounded-2xl px-2 py-2">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                    {piece ? (
                      <Image
                        src={piece.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <span className="flex-1 text-sm leading-snug text-foreground">
                    {pick.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePick(pick.id)}
                    aria-label={`Remove ${pick.name} from my picks`}
                    className="rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="border-t border-border p-3">
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Ask about all {picks.length} on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              onClick={clearPicks}
              className="mt-2 w-full rounded-full py-2 text-xs text-muted-foreground transition hover:text-foreground"
            >
              Clear my picks
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className={cn(
          'flex h-12 items-center gap-2 rounded-full border border-border bg-background pl-4 pr-5 text-sm font-medium text-foreground shadow-[0_12px_30px_-12px_rgba(0,0,0,0.4)] transition hover:bg-muted',
        )}
      >
        <Heart aria-hidden="true" className="size-4 fill-rose-600 text-rose-600" />
        My picks ({picks.length})
      </button>
    </div>
  )
}

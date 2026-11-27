'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

type CarouselProps = {
  label: string
  children: React.ReactNode
  listClassName?: string
  controlsClassName?: string
}

const arrowButtonClass =
  'inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40'

export function Carousel({
  label,
  children,
  listClassName,
  controlsClassName,
}: CarouselProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const [state, setState] = useState({
    overflowing: false,
    atStart: true,
    atEnd: false,
  })

  const measure = useCallback(() => {
    const list = listRef.current
    if (!list) return
    const overflowing = list.scrollWidth - list.clientWidth > 2
    const atStart = list.scrollLeft <= 2
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2
    setState((prev) =>
      prev.overflowing === overflowing &&
      prev.atStart === atStart &&
      prev.atEnd === atEnd
        ? prev
        : { overflowing, atStart, atEnd },
    )
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    Array.from(list.children).forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [measure])

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const list = listRef.current
    if (!list) return
    const card = list.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0
    const step = card ? card.offsetWidth + gap : list.clientWidth * 0.8
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    list.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByCard(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByCard(1)
    }
  }

  return (
    <div>
      <ul
        ref={listRef}
        tabIndex={state.overflowing ? 0 : undefined}
        aria-label={label}
        onScroll={measure}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-3 px-3 pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:scroll-px-5 sm:px-5 [&::-webkit-scrollbar]:hidden',
          listClassName,
        )}
      >
        {children}
      </ul>

      {state.overflowing ? (
        <div
          className={cn(
            'mt-4 flex justify-end gap-2 px-3 sm:px-5',
            controlsClassName,
          )}
        >
          <button
            type="button"
            aria-label="Previous"
            disabled={state.atStart}
            onClick={() => scrollByCard(-1)}
            className={arrowButtonClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={state.atEnd}
            onClick={() => scrollByCard(1)}
            className={arrowButtonClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      ) : null}
    </div>
  )
}

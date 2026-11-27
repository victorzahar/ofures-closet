'use client'

import { Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { AiBadge } from '@/components/ai-badge'
import { cn } from '@/lib/utils'

const POSTER_SMALL = '/videos/hero-poster-540.webp'
const POSTER_LARGE = '/videos/hero-poster.jpg'
const VIDEO_SMALL = '/videos/hero-540.mp4'
const VIDEO_LARGE = '/videos/hero.mp4'
const LARGE_QUERY = '(min-width: 768px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

type Connection = { saveData?: boolean; effectiveType?: string }

function getSkipReason() {
  if (window.matchMedia(REDUCED_QUERY).matches) return 'reduced-motion'
  const connection = (navigator as Navigator & { connection?: Connection })
    .connection
  if (!connection) return null
  if (connection.saveData) return 'save-data'
  if (['slow-2g', '2g'].includes(connection.effectiveType ?? '')) {
    return `slow connection (${connection.effectiveType})`
  }
  return null
}

const mediaClass =
  'size-full object-cover object-top lg:object-[50%_25%]'

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const loggedReason = useRef<string | null>(null)
  const [reduced, setReduced] = useState(false)
  // undefined: not checked yet, null: video allowed, string: why it is skipped
  const [skipReason, setSkipReason] = useState<string | null | undefined>(
    undefined,
  )
  const [paused, setPaused] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(REDUCED_QUERY)
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const startVideo = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (!video.getAttribute('src')) {
      video.src = window.matchMedia(LARGE_QUERY).matches
        ? VIDEO_LARGE
        : VIDEO_SMALL
      video.load()
    }
    setPaused(false)
    video.play().catch(() => setPaused(true))
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reason = getSkipReason()
    setSkipReason(reason)
    if (reason) {
      video.pause()
      if (loggedReason.current !== reason) {
        loggedReason.current = reason
        console.info(`[hero-video] Video skipped: ${reason}`)
      }
      return
    }
    loggedReason.current = null

    if (document.readyState === 'complete') {
      startVideo()
      return
    }
    window.addEventListener('load', startVideo, { once: true })
    return () => window.removeEventListener('load', startVideo)
  }, [reduced, startVideo])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      startVideo()
    } else {
      video.pause()
    }
  }

  const showButton = skipReason === null

  return (
    <div className="absolute inset-0 bg-neutral-100 lg:relative lg:inset-auto lg:order-2 lg:aspect-[4/5] lg:h-[min(40rem,calc(100svh-9rem))] lg:max-w-full lg:justify-self-end lg:overflow-hidden lg:rounded-3xl">
      <picture>
        <source media="(min-width: 768px)" srcSet={POSTER_LARGE} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER_SMALL}
          alt="AI-generated illustration of a smiling woman in an Ankara-print dress inside the boutique"
          fetchPriority="high"
          decoding="async"
          className={cn('absolute inset-0', mediaClass)}
        />
      </picture>

      <video
        ref={videoRef}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => {
          setPaused(false)
          setHasPlayed(true)
        }}
        onPause={() => setPaused(true)}
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          mediaClass,
          hasPlayed && !reduced ? 'opacity-100' : 'opacity-0',
        )}
      />

      <AiBadge />

      {showButton ? (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            paused ? 'Play background video' : 'Pause background video'
          }
          className="absolute bottom-4 right-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-5" />
          ) : (
            <Pause aria-hidden="true" className="size-5" />
          )}
        </button>
      ) : null}
    </div>
  )
}

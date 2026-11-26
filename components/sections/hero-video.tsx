'use client'

import { useEffect, useState } from 'react'

const POSTER = '/videos/hero-poster.jpg'
const VIDEO = '/videos/hero.mp4'

type NetworkInformation = { saveData?: boolean }

function canPlayVideo() {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const connection = (navigator as Navigator & { connection?: NetworkInformation })
    .connection
  return !prefersReducedMotion && !connection?.saveData
}

export function HeroVideo() {
  const [playVideo, setPlayVideo] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPlayVideo(canPlayVideo())
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={POSTER}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-top"
      />
      {playVideo ? (
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={POSTER}
          className="absolute inset-0 size-full object-cover object-top"
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
      ) : null}
    </div>
  )
}

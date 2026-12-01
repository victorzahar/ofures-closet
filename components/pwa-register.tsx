'use client'

import { useEffect } from 'react'

/**
 * Registers the service worker that keeps the offline card and image cache.
 * Pages always come from the network, so a deploy is never hidden.
 */
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    if (!('serviceWorker' in navigator)) return

    function register() {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // The site works without it; installation is a bonus.
      })
    }

    if (document.readyState === 'complete') register()
    else window.addEventListener('load', register)

    return () => window.removeEventListener('load', register)
  }, [])

  return null
}

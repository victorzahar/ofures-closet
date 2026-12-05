'use client'

import { track } from '@vercel/analytics'

type EventValue = string | number | boolean | null

/**
 * Vercel Analytics tracks page views on its own. These events add the few
 * actions that tell us whether the shop filters and enquiry buttons are used.
 * Analytics must never get in the way of the shop.
 */
export function trackEvent(
  name: string,
  properties?: Record<string, EventValue>,
) {
  try {
    track(name, properties)
  } catch {
    // A blocked analytics script should not break a click.
  }
}

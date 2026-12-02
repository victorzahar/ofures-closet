'use client'

import { useEffect, useState } from 'react'

import { readPicks, subscribePicks, type Pick } from '@/lib/picks'

/**
 * The saved list, kept in sync across every heart button and the bar.
 * Starts empty so the server and first client render match, then fills in.
 */
export function usePicks(): Pick[] {
  const [picks, setPicks] = useState<Pick[]>([])

  useEffect(() => {
    setPicks(readPicks())
    return subscribePicks(() => setPicks(readPicks()))
  }, [])

  return picks
}

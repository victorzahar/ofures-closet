/**
 * "My picks" is a saved list on the customer's own phone. It is not a cart,
 * it does not reserve anything and it never claims a size is available.
 */
export type Pick = { id: string; name: string }

const KEY = 'ofures:picks'
const EVENT = 'ofures:picks-changed'
const MAX_PICKS = 20

export function readPicks(): Pick[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (item): item is Pick =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as Pick).id === 'string' &&
          typeof (item as Pick).name === 'string',
      )
      .slice(0, MAX_PICKS)
  } catch {
    return []
  }
}

function writePicks(picks: Pick[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(picks.slice(0, MAX_PICKS)))
  } catch {
    return
  }
  window.dispatchEvent(new Event(EVENT))
}

export function togglePick(pick: Pick) {
  const current = readPicks()
  const exists = current.some((item) => item.id === pick.id)
  writePicks(
    exists ? current.filter((item) => item.id !== pick.id) : [...current, pick],
  )
}

export function removePick(id: string) {
  writePicks(readPicks().filter((item) => item.id !== id))
}

export function clearPicks() {
  writePicks([])
}

export function subscribePicks(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (event.key === KEY) onChange()
  }
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onStorage)
  }
}

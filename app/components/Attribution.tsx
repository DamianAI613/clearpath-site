'use client'

import { useEffect } from 'react'

/* Captures where a visitor came from, once, on arrival.
 *
 * A query parameter only exists on the landing URL - navigate to /work and
 * it is gone - so it is read on first load and kept in sessionStorage for
 * the rest of the visit. ContactForm reads it back and the inquiry email
 * carries it, which makes the inbox the attribution log. No cookie, no
 * third-party script, nothing to block, and it dies when the tab closes.
 *
 * `c` is the ClearPath Cards slug. The cards admin dashboard already counts
 * how many people left a given card for this site; this closes the loop by
 * naming the card on the inquiry that results.
 *
 * Reads the first arrival only: a visitor who lands from a card and then
 * clicks around keeps the card as their source, rather than the last page
 * they happened to pass through.
 */

const KEY = 'cp_src'
const MAX = 60

function clean(v: string | null): string {
  return (v || '').replace(/[^\w.:/-]/g, '').slice(0, MAX)
}

export default function Attribution() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return

      const q = new URLSearchParams(window.location.search)
      const source = clean(q.get('utm_source') || q.get('src'))
      if (!source) return

      const medium = clean(q.get('utm_medium'))
      const card = clean(q.get('c'))

      const parts = [source]
      if (medium) parts.push(medium)
      if (card) parts.push(`card:${card}`)

      sessionStorage.setItem(KEY, parts.join(' / '))
    } catch {
      /* private mode or blocked storage - attribution is best effort */
    }
  }, [])

  return null
}

/** What ContactForm sends with a submission. Empty string when unknown. */
export function readSource(): string {
  try {
    return sessionStorage.getItem(KEY) || ''
  } catch {
    return ''
  }
}

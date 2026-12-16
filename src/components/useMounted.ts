'use client'

import { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}

/**
 * Returns `false` during SSR and the first hydration render, then `true`.
 *
 * Uses `useSyncExternalStore` (not a state-setting effect) so time-dependent,
 * client-only UI can be deferred without hydration mismatches or cascading
 * renders.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )
}

import { useState, useEffect } from 'react'

/**
 * Returns `true` after the first render cycle, by which time Zustand's persist
 * middleware has always completed its synchronous localStorage hydration.
 *
 * We cannot rely on `persist.hasHydrated()` directly in the `useState` lazy
 * initializer because React 18 StrictMode and Vite HMR can cause the check to
 * run before or during hydration, yielding a false negative.
 *
 * Using a "mounted" flag instead is simpler and fully reliable: `useEffect`
 * runs after commit, which is always after Zustand's synchronous hydration.
 */
export function useCartHydrated() {
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  return hydrated
}

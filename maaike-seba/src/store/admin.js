import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

// Password is read from env so it's not a bare string literal in source.
// NOTE: VITE_ vars are still baked into the bundle — real production auth
// must use a server-side endpoint. This removes the hardcoded literal.
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD

export const useAdminStore = create(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (password) => {
        if (ADMIN_PASSWORD && password === ADMIN_PASSWORD) {
          set({ isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: 'maaike-seba-admin',
      // sessionStorage: auth is cleared when the tab/browser closes.
      // This prevents a persisted isAuthenticated:true in localStorage
      // from granting access without re-authenticating.
      storage: createJSONStorage(() => sessionStorage),
    }
  )
)

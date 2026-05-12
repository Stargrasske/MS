import { create } from 'zustand'

// Non-persisted, in-memory only.
// Set to true before navigating to /order-confirmation so that
// direct URL access is rejected and redirected back to /gallery.
export const useOrderStore = create((set) => ({
  pendingConfirmation: false,
  setPendingConfirmation: (v) => set({ pendingConfirmation: v }),
}))

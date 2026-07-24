import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Admin } from '../features/admin/auth/types'

type AuthState = {
  admin: Admin | null
  token: string | null
  login: (admin: Admin, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      admin: null,
      token: null,
      login: (admin, token) => set({ admin, token }),
      logout: () => set({ admin: null, token: null }),
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        admin: state.admin,
        token: state.token,
      }),
    },
  ),
)

import { create } from 'zustand'
import { mockService } from '../lib/mockService'

export const useAuthStore = create((set) => ({
  user: null,
  session: null,
  role: null,
  loading: false,

  initializeAuth: async () => {
    // In this pure mock version, we don't persist session automatically on reload
    // unless we used localStorage. For simplicity, we start logged out.
    // Or we could check localStorage here.
    const savedUser = localStorage.getItem('mock_user')
    if (savedUser) {
        const user = JSON.parse(savedUser)
        set({ user, role: user.user_metadata.role, loading: false })
    } else {
        set({ loading: false })
    }
  },

  signIn: async (email, password) => {
    try {
        const { user, session } = await mockService.signIn(email, password)
        set({ user, session, role: user.user_metadata.role })
        localStorage.setItem('mock_user', JSON.stringify(user))
    } catch (e) {
        throw e
    }
  },

  signOut: async () => {
    set({ user: null, session: null, role: null })
    localStorage.removeItem('mock_user')
  }
}))

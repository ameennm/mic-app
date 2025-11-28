import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useAuthStore = create((set, get) => ({
  user: null,
  session: null,
  role: null,
  loading: true,

  initializeAuth: async () => {
    set({ loading: true })
    const { data: { session } } = await supabase.auth.getSession()

    if (session?.user) {
       // In a real app, we might fetch the role from public.users table if it's not in metadata
       // For this mock, we put role in user_metadata
       const role = session.user.user_metadata?.role || 'student'
       set({ user: session.user, session, role, loading: false })
    } else {
       set({ user: null, session: null, role: null, loading: false })
    }

    // Listener for auth changes
    supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const role = session.user.user_metadata?.role || 'student'
        set({ user: session.user, session, role, loading: false })
      } else {
        set({ user: null, session: null, role: null, loading: false })
      }
    })
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    return data
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    set({ user: null, session: null, role: null })
  }
}))

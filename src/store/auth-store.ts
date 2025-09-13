import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { FirebaseAuthService } from '@/services/firebase/auth'
import { MMKVStorageService } from '@/services/storage/mmkv'

interface User {
  id: string
  email: string
  displayName: string | null
  photoURL: string | null
  provider: 'email' | 'google' | 'apple'
  isPremium: boolean
  createdAt: number
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  
  // Actions
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, displayName: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signInWithApple: () => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  clearError: () => void
  setLoading: (loading: boolean) => void
  updateUser: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      signIn: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        
        try {
          const result = await FirebaseAuthService.signInWithEmail({ email, password })
          
          if (result.user) {
            const user: User = {
              id: result.user.uid,
              email: result.user.email!,
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              provider: 'email',
              isPremium: false, // Would be determined from backend
              createdAt: Date.now()
            }
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            })
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Sign in failed',
            isLoading: false 
          })
          throw error
        }
      },

      signUp: async (email: string, password: string, displayName: string) => {
        set({ isLoading: true, error: null })
        
        try {
          const result = await FirebaseAuthService.signUpWithEmail({ 
            email, 
            password, 
            displayName 
          })
          
          if (result.user) {
            const user: User = {
              id: result.user.uid,
              email: result.user.email!,
              displayName: result.user.displayName || displayName,
              photoURL: result.user.photoURL,
              provider: 'email',
              isPremium: false,
              createdAt: Date.now()
            }
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            })
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Sign up failed',
            isLoading: false 
          })
          throw error
        }
      },

      signInWithGoogle: async () => {
        set({ isLoading: true, error: null })
        
        try {
          const result = await FirebaseAuthService.signInWithGoogle()
          
          if (result.user) {
            const user: User = {
              id: result.user.uid,
              email: result.user.email!,
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              provider: 'google',
              isPremium: false,
              createdAt: Date.now()
            }
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            })
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Google sign in failed',
            isLoading: false 
          })
          throw error
        }
      },

      signInWithApple: async () => {
        set({ isLoading: true, error: null })
        
        try {
          const result = await FirebaseAuthService.signInWithApple()
          
          if (result.user) {
            const user: User = {
              id: result.user.uid,
              email: result.user.email || 'private@apple.com',
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              provider: 'apple',
              isPremium: false,
              createdAt: Date.now()
            }
            
            set({ 
              user, 
              isAuthenticated: true, 
              isLoading: false 
            })
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Apple sign in failed',
            isLoading: false 
          })
          throw error
        }
      },

      signOut: async () => {
        set({ isLoading: true, error: null })
        
        try {
          await FirebaseAuthService.signOut()
          
          // Clear all local data
          MMKVStorageService.clearAuthToken()
          
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Sign out failed',
            isLoading: false 
          })
          throw error
        }
      },

      resetPassword: async (email: string) => {
        set({ isLoading: true, error: null })
        
        try {
          await FirebaseAuthService.resetPassword(email)
          set({ isLoading: false })
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Password reset failed',
            isLoading: false 
          })
          throw error
        }
      },

      clearError: () => {
        set({ error: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({ 
            user: { ...user, ...updates }
          })
        }
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => ({
        getItem: (key: string) => MMKVStorageService.getUserData(key),
        setItem: (key: string, value: string) => MMKVStorageService.setUserData(key, value),
        removeItem: (key: string) => MMKVStorageService.removeUserData(key),
      })),
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
)
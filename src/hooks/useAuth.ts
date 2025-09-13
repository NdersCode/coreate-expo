import { useState, useEffect } from 'react'
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth'
import firestore from '@react-native-firebase/firestore'

interface AuthState {
  user: FirebaseAuthTypes.User | null
  isLoading: boolean
  hasCompletedOnboarding: boolean
}

export const useAuthState = (): AuthState => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false)

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (authUser) => {
      setUser(authUser)
      
      if (authUser) {
        // Check if user has completed onboarding by fetching their profile
        try {
          const userDoc = await firestore()
            .collection('users')
            .doc(authUser.uid)
            .get()
          
          if (userDoc.exists) {
            const userData = userDoc.data()
            setHasCompletedOnboarding(userData?.hasCompletedOnboarding ?? false)
          } else {
            // User document doesn't exist, needs onboarding
            setHasCompletedOnboarding(false)
          }
        } catch (error) {
          console.error('Error checking onboarding status:', error)
          setHasCompletedOnboarding(false)
        }
      } else {
        setHasCompletedOnboarding(false)
      }
      
      setIsLoading(false)
    })

    return unsubscribe
  }, [])

  return {
    user,
    isLoading,
    hasCompletedOnboarding,
  }
}
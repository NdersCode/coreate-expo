import auth from '@react-native-firebase/auth'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { appleAuth } from '@invertase/react-native-apple-authentication'

export interface AuthCredentials {
  email: string
  password: string
}

export interface SignupData extends AuthCredentials {
  displayName: string
}

export class FirebaseAuthService {
  static async signInWithEmail({ email, password }: AuthCredentials) {
    return await auth().signInWithEmailAndPassword(email, password)
  }

  static async signUpWithEmail({ email, password, displayName }: SignupData) {
    const credential = await auth().createUserWithEmailAndPassword(email, password)
    
    if (credential.user) {
      await credential.user.updateProfile({ displayName })
    }
    
    return credential
  }

  static async signInWithGoogle() {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
    const { idToken } = await GoogleSignin.signIn()
    const googleCredential = auth.GoogleAuthProvider.credential(idToken)
    return auth().signInWithCredential(googleCredential)
  }

  static async signInWithApple() {
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    })

    if (!appleAuthRequestResponse.identityToken) {
      throw new Error('Apple Sign-In failed - no identity token returned')
    }

    const { identityToken, nonce } = appleAuthRequestResponse
    const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce)
    
    return auth().signInWithCredential(appleCredential)
  }

  static async signOut() {
    return await auth().signOut()
  }

  static async resetPassword(email: string) {
    return await auth().sendPasswordResetEmail(email)
  }

  static getCurrentUser() {
    return auth().currentUser
  }

  static onAuthStateChanged(callback: (user: any) => void) {
    return auth().onAuthStateChanged(callback)
  }
}
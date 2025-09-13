import firestore from '@react-native-firebase/firestore'
import { Box } from '@/types/boxes'

export class FirestoreService {
  // Collections
  private static USERS_COLLECTION = 'users'
  private static BOXES_COLLECTION = 'boxes'
  private static PROGRESS_COLLECTION = 'progress'

  // User operations
  static async createUser(userId: string, userData: any) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .set({
        ...userData,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      })
  }

  static async getUser(userId: string) {
    const doc = await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .get()
    
    return doc.exists ? doc.data() : null
  }

  static async updateUser(userId: string, updates: any) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .update({
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      })
  }

  // Box operations
  static async createBox(userId: string, box: Partial<Box>) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.BOXES_COLLECTION)
      .add({
        ...box,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      })
  }

  static async updateBox(userId: string, boxId: string, updates: Partial<Box>) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.BOXES_COLLECTION)
      .doc(boxId)
      .update({
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      })
  }

  static async deleteBox(userId: string, boxId: string) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.BOXES_COLLECTION)
      .doc(boxId)
      .delete()
  }

  static async getUserBoxes(userId: string, limit = 50) {
    const snapshot = await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.BOXES_COLLECTION)
      .orderBy('updatedAt', 'desc')
      .limit(limit)
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  }

  // Progress operations
  static async updateProgress(userId: string, progressData: any) {
    return await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.PROGRESS_COLLECTION)
      .doc('current')
      .set({
        ...progressData,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      }, { merge: true })
  }

  static async getProgress(userId: string) {
    const doc = await firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.PROGRESS_COLLECTION)
      .doc('current')
      .get()
    
    return doc.exists ? doc.data() : null
  }

  // Real-time listeners
  static listenToUserBoxes(userId: string, callback: (boxes: any[]) => void) {
    return firestore()
      .collection(this.USERS_COLLECTION)
      .doc(userId)
      .collection(this.BOXES_COLLECTION)
      .orderBy('updatedAt', 'desc')
      .onSnapshot(snapshot => {
        const boxes = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        callback(boxes)
      })
  }
}
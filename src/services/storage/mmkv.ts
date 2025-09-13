import { MMKV } from 'react-native-mmkv'

// Create different MMKV instances for different data types
const userStorage = new MMKV({ id: 'user-data', encryptionKey: 'user-key-2025' })
const boxesStorage = new MMKV({ id: 'boxes-data', encryptionKey: 'boxes-key-2025' })
const settingsStorage = new MMKV({ id: 'settings-data' }) // No encryption for settings
const cacheStorage = new MMKV({ id: 'cache-data' })

export interface StorageItem<T = any> {
  value: T
  timestamp: number
  expiresAt?: number
}

export class MMKVStorageService {
  // User data operations
  static setUserData<T>(key: string, value: T): void {
    const item: StorageItem<T> = {
      value,
      timestamp: Date.now()
    }
    userStorage.set(key, JSON.stringify(item))
  }

  static getUserData<T>(key: string): T | null {
    try {
      const stored = userStorage.getString(key)
      if (!stored) return null
      
      const item: StorageItem<T> = JSON.parse(stored)
      return item.value
    } catch {
      return null
    }
  }

  static removeUserData(key: string): void {
    userStorage.delete(key)
  }

  static clearUserData(): void {
    userStorage.clearAll()
  }

  // Boxes data operations (with versioning for sync)
  static setBoxData<T>(key: string, value: T, version?: number): void {
    const item: StorageItem<T> = {
      value: {
        ...value,
        version: version || Date.now(),
        lastModified: Date.now()
      },
      timestamp: Date.now()
    }
    boxesStorage.set(key, JSON.stringify(item))
  }

  static getBoxData<T>(key: string): T | null {
    try {
      const stored = boxesStorage.getString(key)
      if (!stored) return null
      
      const item: StorageItem<T> = JSON.parse(stored)
      return item.value
    } catch {
      return null
    }
  }

  static getAllBoxes<T>(): Record<string, T> {
    const keys = boxesStorage.getAllKeys()
    const boxes: Record<string, T> = {}
    
    keys.forEach(key => {
      const data = this.getBoxData<T>(key)
      if (data) {
        boxes[key] = data
      }
    })
    
    return boxes
  }

  static removeBoxData(key: string): void {
    boxesStorage.delete(key)
  }

  static getBoxKeys(): string[] {
    return boxesStorage.getAllKeys()
  }

  // Settings operations
  static setSetting<T>(key: string, value: T): void {
    settingsStorage.set(key, JSON.stringify(value))
  }

  static getSetting<T>(key: string, defaultValue?: T): T | null {
    try {
      const stored = settingsStorage.getString(key)
      if (!stored) return defaultValue || null
      
      return JSON.parse(stored)
    } catch {
      return defaultValue || null
    }
  }

  static removeSetting(key: string): void {
    settingsStorage.delete(key)
  }

  // Cache operations (with TTL support)
  static setCache<T>(key: string, value: T, ttlMinutes?: number): void {
    const item: StorageItem<T> = {
      value,
      timestamp: Date.now(),
      expiresAt: ttlMinutes ? Date.now() + (ttlMinutes * 60 * 1000) : undefined
    }
    cacheStorage.set(key, JSON.stringify(item))
  }

  static getCache<T>(key: string): T | null {
    try {
      const stored = cacheStorage.getString(key)
      if (!stored) return null
      
      const item: StorageItem<T> = JSON.parse(stored)
      
      // Check if expired
      if (item.expiresAt && Date.now() > item.expiresAt) {
        cacheStorage.delete(key)
        return null
      }
      
      return item.value
    } catch {
      return null
    }
  }

  static removeCache(key: string): void {
    cacheStorage.delete(key)
  }

  static clearExpiredCache(): void {
    const keys = cacheStorage.getAllKeys()
    const now = Date.now()
    
    keys.forEach(key => {
      try {
        const stored = cacheStorage.getString(key)
        if (stored) {
          const item: StorageItem = JSON.parse(stored)
          if (item.expiresAt && now > item.expiresAt) {
            cacheStorage.delete(key)
          }
        }
      } catch {
        // Remove corrupted entries
        cacheStorage.delete(key)
      }
    })
  }

  // Utility operations
  static getStorageStats() {
    const userKeys = userStorage.getAllKeys()
    const boxKeys = boxesStorage.getAllKeys()
    const settingKeys = settingsStorage.getAllKeys()
    const cacheKeys = cacheStorage.getAllKeys()

    return {
      user: {
        keys: userKeys.length,
        totalSize: this.calculateStorageSize(userStorage, userKeys)
      },
      boxes: {
        keys: boxKeys.length,
        totalSize: this.calculateStorageSize(boxesStorage, boxKeys)
      },
      settings: {
        keys: settingKeys.length,
        totalSize: this.calculateStorageSize(settingsStorage, settingKeys)
      },
      cache: {
        keys: cacheKeys.length,
        totalSize: this.calculateStorageSize(cacheStorage, cacheKeys)
      }
    }
  }

  private static calculateStorageSize(storage: MMKV, keys: string[]): number {
    let totalSize = 0
    keys.forEach(key => {
      const value = storage.getString(key)
      if (value) {
        totalSize += new Blob([value]).size
      }
    })
    return totalSize
  }

  static exportData(): string {
    const data = {
      user: this.exportStorageData(userStorage),
      boxes: this.exportStorageData(boxesStorage),
      settings: this.exportStorageData(settingsStorage),
      exportedAt: new Date().toISOString()
    }
    return JSON.stringify(data, null, 2)
  }

  private static exportStorageData(storage: MMKV): Record<string, any> {
    const keys = storage.getAllKeys()
    const data: Record<string, any> = {}
    
    keys.forEach(key => {
      const value = storage.getString(key)
      if (value) {
        try {
          data[key] = JSON.parse(value)
        } catch {
          data[key] = value
        }
      }
    })
    
    return data
  }

  static async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData)
      
      if (data.user) {
        Object.entries(data.user).forEach(([key, value]) => {
          userStorage.set(key, JSON.stringify(value))
        })
      }
      
      if (data.boxes) {
        Object.entries(data.boxes).forEach(([key, value]) => {
          boxesStorage.set(key, JSON.stringify(value))
        })
      }
      
      if (data.settings) {
        Object.entries(data.settings).forEach(([key, value]) => {
          settingsStorage.set(key, JSON.stringify(value))
        })
      }
      
    } catch (error) {
      throw new Error(`Failed to import data: ${error}`)
    }
  }

  // Specific app data helpers
  static setAuthToken(token: string): void {
    this.setUserData('auth_token', token)
  }

  static getAuthToken(): string | null {
    return this.getUserData<string>('auth_token')
  }

  static clearAuthToken(): void {
    this.removeUserData('auth_token')
  }

  static setThemeMode(mode: 'light' | 'dark' | 'system'): void {
    this.setSetting('theme_mode', mode)
  }

  static getThemeMode(): 'light' | 'dark' | 'system' {
    return this.getSetting('theme_mode', 'system')
  }

  static setLastSync(timestamp: number): void {
    this.setSetting('last_sync', timestamp)
  }

  static getLastSync(): number {
    return this.getSetting('last_sync', 0)
  }

  static setOnboardingCompleted(completed: boolean): void {
    this.setSetting('onboarding_completed', completed)
  }

  static isOnboardingCompleted(): boolean {
    return this.getSetting('onboarding_completed', false)
  }

  // Cleanup operations
  static clearAllData(): void {
    userStorage.clearAll()
    boxesStorage.clearAll()
    settingsStorage.clearAll()
    cacheStorage.clearAll()
  }

  static clearAppData(): void {
    userStorage.clearAll()
    boxesStorage.clearAll()
    // Keep settings and clear cache
    cacheStorage.clearAll()
  }
}
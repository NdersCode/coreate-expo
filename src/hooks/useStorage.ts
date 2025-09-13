import { useState, useCallback } from 'react'

// Mock MMKV storage interface
// In a real implementation, this would use react-native-mmkv
interface StorageInterface {
  getString: (key: string) => string | undefined
  setString: (key: string, value: string) => void
  getNumber: (key: string) => number | undefined
  setNumber: (key: string, value: number) => void
  getBoolean: (key: string) => boolean | undefined
  setBoolean: (key: string, value: boolean) => void
  delete: (key: string) => void
  getAllKeys: () => string[]
  clearAll: () => void
}

// Mock storage implementation
const mockStorage: StorageInterface = {
  getString: (key: string) => {
    const item = localStorage.getItem(key)
    return item || undefined
  },
  setString: (key: string, value: string) => {
    localStorage.setItem(key, value)
  },
  getNumber: (key: string) => {
    const item = localStorage.getItem(key)
    return item ? parseFloat(item) : undefined
  },
  setNumber: (key: string, value: number) => {
    localStorage.setItem(key, value.toString())
  },
  getBoolean: (key: string) => {
    const item = localStorage.getItem(key)
    return item ? item === 'true' : undefined
  },
  setBoolean: (key: string, value: boolean) => {
    localStorage.setItem(key, value.toString())
  },
  delete: (key: string) => {
    localStorage.removeItem(key)
  },
  getAllKeys: () => {
    return Object.keys(localStorage)
  },
  clearAll: () => {
    localStorage.clear()
  }
}

export function useStorage() {
  const [error, setError] = useState<string | null>(null)

  const getString = useCallback((key: string, defaultValue?: string) => {
    try {
      setError(null)
      const value = mockStorage.getString(key)
      return value !== undefined ? value : defaultValue
    } catch (err) {
      setError(`Failed to get string for key: ${key}`)
      return defaultValue
    }
  }, [])

  const setString = useCallback((key: string, value: string) => {
    try {
      setError(null)
      mockStorage.setString(key, value)
      return true
    } catch (err) {
      setError(`Failed to set string for key: ${key}`)
      return false
    }
  }, [])

  const getNumber = useCallback((key: string, defaultValue?: number) => {
    try {
      setError(null)
      const value = mockStorage.getNumber(key)
      return value !== undefined ? value : defaultValue
    } catch (err) {
      setError(`Failed to get number for key: ${key}`)
      return defaultValue
    }
  }, [])

  const setNumber = useCallback((key: string, value: number) => {
    try {
      setError(null)
      mockStorage.setNumber(key, value)
      return true
    } catch (err) {
      setError(`Failed to set number for key: ${key}`)
      return false
    }
  }, [])

  const getBoolean = useCallback((key: string, defaultValue?: boolean) => {
    try {
      setError(null)
      const value = mockStorage.getBoolean(key)
      return value !== undefined ? value : defaultValue
    } catch (err) {
      setError(`Failed to get boolean for key: ${key}`)
      return defaultValue
    }
  }, [])

  const setBoolean = useCallback((key: string, value: boolean) => {
    try {
      setError(null)
      mockStorage.setBoolean(key, value)
      return true
    } catch (err) {
      setError(`Failed to set boolean for key: ${key}`)
      return false
    }
  }, [])

  const getObject = useCallback(<T>(key: string, defaultValue?: T): T | undefined => {
    try {
      setError(null)
      const value = mockStorage.getString(key)
      if (value) {
        return JSON.parse(value) as T
      }
      return defaultValue
    } catch (err) {
      setError(`Failed to get object for key: ${key}`)
      return defaultValue
    }
  }, [])

  const setObject = useCallback(<T>(key: string, value: T): boolean => {
    try {
      setError(null)
      mockStorage.setString(key, JSON.stringify(value))
      return true
    } catch (err) {
      setError(`Failed to set object for key: ${key}`)
      return false
    }
  }, [])

  const deleteItem = useCallback((key: string) => {
    try {
      setError(null)
      mockStorage.delete(key)
      return true
    } catch (err) {
      setError(`Failed to delete key: ${key}`)
      return false
    }
  }, [])

  const getAllKeys = useCallback(() => {
    try {
      setError(null)
      return mockStorage.getAllKeys()
    } catch (err) {
      setError('Failed to get all keys')
      return []
    }
  }, [])

  const clearAll = useCallback(() => {
    try {
      setError(null)
      mockStorage.clearAll()
      return true
    } catch (err) {
      setError('Failed to clear all storage')
      return false
    }
  }, [])

  const getStorageSize = useCallback(() => {
    try {
      const keys = getAllKeys()
      let size = 0
      keys.forEach(key => {
        const value = mockStorage.getString(key)
        if (value) {
          size += key.length + value.length
        }
      })
      return size // Returns size in characters (approximation)
    } catch (err) {
      setError('Failed to calculate storage size')
      return 0
    }
  }, [getAllKeys])

  return {
    error,
    getString,
    setString,
    getNumber,
    setNumber,
    getBoolean,
    setBoolean,
    getObject,
    setObject,
    deleteItem,
    getAllKeys,
    clearAll,
    getStorageSize,
  }
}
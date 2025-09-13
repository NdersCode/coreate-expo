import { useState, useEffect, useCallback } from 'react'

interface QuotaLimits {
  boxes: {
    used: number
    limit: number
  }
  content: {
    used: number
    limit: number
  }
  audioMinutes: {
    used: number
    limit: number
  }
  storage: {
    used: number // in MB
    limit: number // in MB
  }
}

interface QuotaState {
  limits: QuotaLimits
  isPro: boolean
  isNearLimit: boolean
  blockedActions: string[]
}

export function useQuota() {
  const [quotaState, setQuotaState] = useState<QuotaState>({
    limits: {
      boxes: { used: 0, limit: 3 },
      content: { used: 0, limit: 50 },
      audioMinutes: { used: 0, limit: 60 },
      storage: { used: 0, limit: 100 },
    },
    isPro: false,
    isNearLimit: false,
    blockedActions: [],
  })

  const [loading, setLoading] = useState(true)

  const checkQuotaLimits = useCallback(() => {
    const { limits, isPro } = quotaState
    const blockedActions: string[] = []
    let isNearLimit = false

    if (!isPro) {
      // Check if user is at limits
      if (limits.boxes.used >= limits.boxes.limit) {
        blockedActions.push('create_box')
      }
      if (limits.content.used >= limits.content.limit) {
        blockedActions.push('add_content')
      }
      if (limits.audioMinutes.used >= limits.audioMinutes.limit) {
        blockedActions.push('record_audio')
      }
      if (limits.storage.used >= limits.storage.limit) {
        blockedActions.push('upload_files')
      }

      // Check if user is near limits (80% threshold)
      isNearLimit = 
        limits.boxes.used / limits.boxes.limit >= 0.8 ||
        limits.content.used / limits.content.limit >= 0.8 ||
        limits.audioMinutes.used / limits.audioMinutes.limit >= 0.8 ||
        limits.storage.used / limits.storage.limit >= 0.8
    }

    setQuotaState(prev => ({
      ...prev,
      isNearLimit,
      blockedActions,
    }))
  }, [quotaState])

  const fetchQuota = useCallback(async () => {
    try {
      setLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      // Mock quota data
      const mockQuota: QuotaState = {
        limits: {
          boxes: { used: 2, limit: 3 },
          content: { used: 35, limit: 50 },
          audioMinutes: { used: 45, limit: 60 },
          storage: { used: 67, limit: 100 },
        },
        isPro: false,
        isNearLimit: false,
        blockedActions: [],
      }

      setQuotaState(mockQuota)
    } catch (error) {
      console.error('Failed to fetch quota:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const updateUsage = useCallback((
    type: 'boxes' | 'content' | 'audioMinutes' | 'storage',
    amount: number
  ) => {
    setQuotaState(prev => ({
      ...prev,
      limits: {
        ...prev.limits,
        [type]: {
          ...prev.limits[type],
          used: Math.max(0, prev.limits[type].used + amount),
        },
      },
    }))
  }, [])

  const canPerformAction = useCallback((action: string) => {
    return !quotaState.blockedActions.includes(action)
  }, [quotaState.blockedActions])

  const getUsagePercentage = useCallback((type: keyof QuotaLimits) => {
    const { used, limit } = quotaState.limits[type]
    return limit > 0 ? (used / limit) * 100 : 0
  }, [quotaState.limits])

  const getRemainingQuota = useCallback((type: keyof QuotaLimits) => {
    const { used, limit } = quotaState.limits[type]
    return Math.max(0, limit - used)
  }, [quotaState.limits])

  useEffect(() => {
    fetchQuota()
  }, [fetchQuota])

  useEffect(() => {
    checkQuotaLimits()
  }, [checkQuotaLimits])

  return {
    ...quotaState,
    loading,
    fetchQuota,
    updateUsage,
    canPerformAction,
    getUsagePercentage,
    getRemainingQuota,
  }
}
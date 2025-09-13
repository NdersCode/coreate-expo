import { useState, useEffect, useCallback } from 'react'

interface ProgressStats {
  currentStreak: number
  longestStreak: number
  totalBoxes: number
  completedBoxes: number
  totalContent: number
  weeklyGoal: number
  weeklyProgress: number
  lastActiveDate: Date | null
}

interface DailyActivity {
  date: Date
  boxesCreated: number
  contentAdded: number
  completed: boolean
}

export function useProgress() {
  const [stats, setStats] = useState<ProgressStats>({
    currentStreak: 0,
    longestStreak: 0,
    totalBoxes: 0,
    completedBoxes: 0,
    totalContent: 0,
    weeklyGoal: 5,
    weeklyProgress: 0,
    lastActiveDate: null,
  })

  const [weeklyData, setWeeklyData] = useState<DailyActivity[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProgress = useCallback(async () => {
    try {
      setLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockStats: ProgressStats = {
        currentStreak: 5,
        longestStreak: 12,
        totalBoxes: 25,
        completedBoxes: 18,
        totalContent: 87,
        weeklyGoal: 5,
        weeklyProgress: 3,
        lastActiveDate: new Date(),
      }
      
      const mockWeeklyData: DailyActivity[] = Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000),
        boxesCreated: Math.floor(Math.random() * 3),
        contentAdded: Math.floor(Math.random() * 5),
        completed: Math.random() > 0.3,
      }))
      
      setStats(mockStats)
      setWeeklyData(mockWeeklyData)
    } catch (error) {
      console.error('Failed to fetch progress:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const updateProgress = useCallback((type: 'box_created' | 'content_added' | 'box_completed') => {
    setStats(prev => {
      const updates = { ...prev, lastActiveDate: new Date() }
      
      switch (type) {
        case 'box_created':
          updates.totalBoxes += 1
          break
        case 'content_added':
          updates.totalContent += 1
          break
        case 'box_completed':
          updates.completedBoxes += 1
          break
      }
      
      return updates
    })
  }, [])

  const updateWeeklyGoal = useCallback((goal: number) => {
    setStats(prev => ({ ...prev, weeklyGoal: goal }))
  }, [])

  const getProgressPercentage = useCallback(() => {
    if (stats.weeklyGoal === 0) return 0
    return Math.min((stats.weeklyProgress / stats.weeklyGoal) * 100, 100)
  }, [stats.weeklyGoal, stats.weeklyProgress])

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  return {
    stats,
    weeklyData,
    loading,
    fetchProgress,
    updateProgress,
    updateWeeklyGoal,
    getProgressPercentage,
  }
}
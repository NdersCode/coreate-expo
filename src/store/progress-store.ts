import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { MMKVStorageService } from '@/services/storage/mmkv'

interface DailyProgress {
  date: string // YYYY-MM-DD format
  boxesCreated: number
  ideasAdded: number
  scriptsWritten: number
  audioRecorded: number // minutes
  goalsCompleted: boolean
}

interface WeeklyStats {
  week: string // YYYY-Www format (ISO week)
  totalBoxes: number
  totalIdeas: number
  totalScripts: number
  totalAudioMinutes: number
  daysActive: number
}

interface Achievement {
  id: string
  type: 'streak' | 'boxes' | 'ideas' | 'scripts' | 'audio' | 'milestone'
  title: string
  description: string
  unlockedAt: number
  isNew: boolean
}

interface ProgressGoals {
  daily: {
    boxes: number
    ideas: number
    audioMinutes: number
  }
  weekly: {
    boxes: number
    ideas: number
    audioMinutes: number
  }
}

interface ProgressState {
  currentStreak: number
  longestStreak: number
  totalBoxes: number
  totalIdeas: number
  totalScripts: number
  totalAudioMinutes: number
  
  dailyProgress: Record<string, DailyProgress>
  weeklyStats: Record<string, WeeklyStats>
  achievements: Achievement[]
  goals: ProgressGoals
  
  lastActiveDate: string | null
  
  // Actions
  recordBoxCreated: (date?: string) => void
  recordIdeaAdded: (date?: string) => void
  recordScriptWritten: (date?: string) => void
  recordAudioRecorded: (minutes: number, date?: string) => void
  
  updateStreak: () => void
  checkDailyGoals: (date?: string) => boolean
  unlockAchievement: (achievement: Omit<Achievement, 'id' | 'unlockedAt' | 'isNew'>) => void
  markAchievementAsSeen: (achievementId: string) => void
  
  updateGoals: (goals: Partial<ProgressGoals>) => void
  
  // Getters
  getTodayProgress: () => DailyProgress
  getCurrentWeekStats: () => WeeklyStats
  getProgressForDateRange: (startDate: string, endDate: string) => DailyProgress[]
  getNewAchievements: () => Achievement[]
  getStreakData: () => { current: number; longest: number; isActive: boolean }
}

const formatDate = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0]
}

const formatWeek = (date: Date = new Date()): string => {
  const year = date.getFullYear()
  const startOfYear = new Date(year, 0, 1)
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000))
  const week = Math.ceil((dayOfYear + startOfYear.getDay() + 1) / 7)
  return `${year}-W${week.toString().padStart(2, '0')}`
}

const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 5)

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      currentStreak: 0,
      longestStreak: 0,
      totalBoxes: 0,
      totalIdeas: 0,
      totalScripts: 0,
      totalAudioMinutes: 0,
      
      dailyProgress: {},
      weeklyStats: {},
      achievements: [],
      goals: {
        daily: {
          boxes: 1,
          ideas: 3,
          audioMinutes: 5
        },
        weekly: {
          boxes: 5,
          ideas: 15,
          audioMinutes: 30
        }
      },
      
      lastActiveDate: null,

      recordBoxCreated: (date = formatDate()) => {
        const state = get()
        const today = state.dailyProgress[date] || {
          date,
          boxesCreated: 0,
          ideasAdded: 0,
          scriptsWritten: 0,
          audioRecorded: 0,
          goalsCompleted: false
        }
        
        const updatedDaily = {
          ...today,
          boxesCreated: today.boxesCreated + 1
        }
        
        set({
          totalBoxes: state.totalBoxes + 1,
          dailyProgress: {
            ...state.dailyProgress,
            [date]: updatedDaily
          },
          lastActiveDate: date
        })
        
        get().updateStreak()
        get().checkDailyGoals(date)
        
        // Check for achievements
        const newTotal = state.totalBoxes + 1
        if ([5, 10, 25, 50, 100].includes(newTotal)) {
          get().unlockAchievement({
            type: 'boxes',
            title: `${newTotal} Boxes Created`,
            description: `You've successfully created ${newTotal} content boxes!`
          })
        }
      },

      recordIdeaAdded: (date = formatDate()) => {
        const state = get()
        const today = state.dailyProgress[date] || {
          date,
          boxesCreated: 0,
          ideasAdded: 0,
          scriptsWritten: 0,
          audioRecorded: 0,
          goalsCompleted: false
        }
        
        const updatedDaily = {
          ...today,
          ideasAdded: today.ideasAdded + 1
        }
        
        set({
          totalIdeas: state.totalIdeas + 1,
          dailyProgress: {
            ...state.dailyProgress,
            [date]: updatedDaily
          },
          lastActiveDate: date
        })
        
        get().checkDailyGoals(date)
      },

      recordScriptWritten: (date = formatDate()) => {
        const state = get()
        const today = state.dailyProgress[date] || {
          date,
          boxesCreated: 0,
          ideasAdded: 0,
          scriptsWritten: 0,
          audioRecorded: 0,
          goalsCompleted: false
        }
        
        const updatedDaily = {
          ...today,
          scriptsWritten: today.scriptsWritten + 1
        }
        
        set({
          totalScripts: state.totalScripts + 1,
          dailyProgress: {
            ...state.dailyProgress,
            [date]: updatedDaily
          },
          lastActiveDate: date
        })
        
        get().checkDailyGoals(date)
      },

      recordAudioRecorded: (minutes: number, date = formatDate()) => {
        const state = get()
        const today = state.dailyProgress[date] || {
          date,
          boxesCreated: 0,
          ideasAdded: 0,
          scriptsWritten: 0,
          audioRecorded: 0,
          goalsCompleted: false
        }
        
        const updatedDaily = {
          ...today,
          audioRecorded: today.audioRecorded + minutes
        }
        
        set({
          totalAudioMinutes: state.totalAudioMinutes + minutes,
          dailyProgress: {
            ...state.dailyProgress,
            [date]: updatedDaily
          },
          lastActiveDate: date
        })
        
        get().checkDailyGoals(date)
      },

      updateStreak: () => {
        const state = get()
        const today = formatDate()
        const yesterday = formatDate(new Date(Date.now() - 24 * 60 * 60 * 1000))
        
        const todayProgress = state.dailyProgress[today]
        const wasActiveToday = todayProgress && (
          todayProgress.boxesCreated > 0 ||
          todayProgress.ideasAdded > 0 ||
          todayProgress.scriptsWritten > 0 ||
          todayProgress.audioRecorded > 0
        )
        
        if (wasActiveToday) {
          if (state.lastActiveDate === yesterday || state.currentStreak === 0) {
            const newStreak = state.currentStreak + 1
            const newLongest = Math.max(newStreak, state.longestStreak)
            
            set({
              currentStreak: newStreak,
              longestStreak: newLongest
            })
            
            // Streak achievements
            if ([3, 7, 14, 30, 100].includes(newStreak)) {
              get().unlockAchievement({
                type: 'streak',
                title: `${newStreak} Day Streak`,
                description: `Amazing! You've been active for ${newStreak} consecutive days!`
              })
            }
          }
        } else if (state.lastActiveDate && state.lastActiveDate < yesterday) {
          // Streak broken
          set({ currentStreak: 0 })
        }
      },

      checkDailyGoals: (date = formatDate()) => {
        const state = get()
        const dayProgress = state.dailyProgress[date]
        
        if (!dayProgress) return false
        
        const goals = state.goals.daily
        const goalsCompleted = (
          dayProgress.boxesCreated >= goals.boxes &&
          dayProgress.ideasAdded >= goals.ideas &&
          dayProgress.audioRecorded >= goals.audioMinutes
        )
        
        if (goalsCompleted && !dayProgress.goalsCompleted) {
          set({
            dailyProgress: {
              ...state.dailyProgress,
              [date]: {
                ...dayProgress,
                goalsCompleted: true
              }
            }
          })
          
          get().unlockAchievement({
            type: 'milestone',
            title: 'Daily Goals Completed',
            description: 'You completed all your daily goals today!'
          })
        }
        
        return goalsCompleted
      },

      unlockAchievement: (achievement: Omit<Achievement, 'id' | 'unlockedAt' | 'isNew'>) => {
        const newAchievement: Achievement = {
          ...achievement,
          id: generateId(),
          unlockedAt: Date.now(),
          isNew: true
        }
        
        set({
          achievements: [...get().achievements, newAchievement]
        })
      },

      markAchievementAsSeen: (achievementId: string) => {
        const state = get()
        const updatedAchievements = state.achievements.map(achievement =>
          achievement.id === achievementId
            ? { ...achievement, isNew: false }
            : achievement
        )
        
        set({ achievements: updatedAchievements })
      },

      updateGoals: (goals: Partial<ProgressGoals>) => {
        const state = get()
        set({
          goals: {
            daily: { ...state.goals.daily, ...goals.daily },
            weekly: { ...state.goals.weekly, ...goals.weekly }
          }
        })
      },

      getTodayProgress: () => {
        const today = formatDate()
        const state = get()
        return state.dailyProgress[today] || {
          date: today,
          boxesCreated: 0,
          ideasAdded: 0,
          scriptsWritten: 0,
          audioRecorded: 0,
          goalsCompleted: false
        }
      },

      getCurrentWeekStats: () => {
        const week = formatWeek()
        const state = get()
        return state.weeklyStats[week] || {
          week,
          totalBoxes: 0,
          totalIdeas: 0,
          totalScripts: 0,
          totalAudioMinutes: 0,
          daysActive: 0
        }
      },

      getProgressForDateRange: (startDate: string, endDate: string) => {
        const state = get()
        const result: DailyProgress[] = []
        const start = new Date(startDate)
        const end = new Date(endDate)
        
        for (let d = start; d <= end; d.setDate(d.getDate() + 1)) {
          const dateStr = formatDate(d)
          result.push(state.dailyProgress[dateStr] || {
            date: dateStr,
            boxesCreated: 0,
            ideasAdded: 0,
            scriptsWritten: 0,
            audioRecorded: 0,
            goalsCompleted: false
          })
        }
        
        return result
      },

      getNewAchievements: () => {
        return get().achievements.filter(achievement => achievement.isNew)
      },

      getStreakData: () => {
        const state = get()
        const today = formatDate()
        const todayProgress = state.dailyProgress[today]
        const isActive = !!(todayProgress && (
          todayProgress.boxesCreated > 0 ||
          todayProgress.ideasAdded > 0 ||
          todayProgress.scriptsWritten > 0 ||
          todayProgress.audioRecorded > 0
        ))
        
        return {
          current: state.currentStreak,
          longest: state.longestStreak,
          isActive
        }
      }
    }),
    {
      name: 'progress-storage',
      storage: createJSONStorage(() => ({
        getItem: (key: string) => MMKVStorageService.getUserData(key),
        setItem: (key: string, value: string) => MMKVStorageService.setUserData(key, value),
        removeItem: (key: string) => MMKVStorageService.removeUserData(key),
      })),
    }
  )
)
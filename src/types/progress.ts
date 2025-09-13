// Progress tracking types
export interface DailyProgress {
  date: string // YYYY-MM-DD format
  boxesCreated: number
  ideasAdded: number
  scriptsWritten: number
  audioRecorded: number // minutes
  goalsCompleted: boolean
}

export interface WeeklyStats {
  week: string // YYYY-Www format (ISO week)
  totalBoxes: number
  totalIdeas: number
  totalScripts: number
  totalAudioMinutes: number
  daysActive: number
}

export interface MonthlyStats {
  month: string // YYYY-MM format
  totalBoxes: number
  totalIdeas: number
  totalScripts: number
  totalAudioMinutes: number
  averageDailyActivity: number
  completedDays: number
}

export interface Achievement {
  id: string
  type: 'streak' | 'boxes' | 'ideas' | 'scripts' | 'audio' | 'milestone'
  title: string
  description: string
  icon?: string
  unlockedAt: number
  isNew: boolean
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

export interface ProgressGoals {
  daily: {
    boxes: number
    ideas: number
    audioMinutes: number
    scriptsWritten: number
  }
  weekly: {
    boxes: number
    ideas: number
    audioMinutes: number
    scriptsWritten: number
  }
  monthly: {
    boxes: number
    ideas: number
    audioMinutes: number
    scriptsWritten: number
  }
}

export interface StreakData {
  current: number
  longest: number
  isActive: boolean
  lastActiveDate: string | null
}

export interface ActivityHeatmap {
  date: string
  activity: number // 0-4 scale representing activity level
  boxesCreated: number
  totalActions: number
}

export interface ProgressInsight {
  id: string
  type: 'trend' | 'achievement' | 'suggestion' | 'milestone'
  title: string
  description: string
  value?: number
  change?: number // percentage change
  period: 'daily' | 'weekly' | 'monthly'
  createdAt: number
}

export interface UserStats {
  totalBoxes: number
  totalIdeas: number
  totalScripts: number
  totalAudioMinutes: number
  totalDaysActive: number
  averageSessionTime: number // minutes
  favoriteTimeOfDay: string // HH:MM format
  mostProductiveDay: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
  joinedAt: number
}

export interface ProgressChartData {
  date: string
  boxes: number
  ideas: number
  scripts: number
  audioMinutes: number
}

export interface GoalProgress {
  type: 'daily' | 'weekly' | 'monthly'
  target: number
  current: number
  percentage: number
  isCompleted: boolean
  daysRemaining?: number
}
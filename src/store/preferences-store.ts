import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { MMKVStorageService } from '@/services/storage/mmkv'

interface NotificationSettings {
  enabled: boolean
  dailyReminders: boolean
  goalReminders: boolean
  streakReminders: boolean
  achievementNotifications: boolean
  quietHours: {
    enabled: boolean
    startTime: string // HH:MM format
    endTime: string // HH:MM format
  }
}

interface AudioSettings {
  defaultQuality: 'low' | 'medium' | 'high'
  maxRecordingDuration: number // minutes
  autoTranscribe: boolean
  noiseReduction: boolean
}

interface SyncSettings {
  autoSync: boolean
  wifiOnly: boolean
  syncInterval: number // minutes
  backupToCloud: boolean
}

interface UIPreferences {
  theme: 'light' | 'dark' | 'system'
  colorScheme: 'purple' | 'blue' | 'green' | 'orange'
  fontSize: 'small' | 'medium' | 'large'
  compactMode: boolean
  showTutorialTips: boolean
}

interface PrivacySettings {
  analyticsEnabled: boolean
  crashReportingEnabled: boolean
  usageDataSharing: boolean
  biometricAuth: boolean
}

interface PreferencesState {
  notifications: NotificationSettings
  audio: AudioSettings
  sync: SyncSettings
  ui: UIPreferences
  privacy: PrivacySettings
  
  // Onboarding & tutorial
  hasCompletedOnboarding: boolean
  tutorialStepsCompleted: string[]
  
  // Feature flags
  betaFeatures: {
    aiContentGeneration: boolean
    advancedAnalytics: boolean
    collaborativeEditing: boolean
  }
  
  // Usage preferences
  defaultBoxType: 'idea' | 'script' | 'notes'
  favoriteFeatures: string[]
  
  // Actions
  updateNotifications: (settings: Partial<NotificationSettings>) => void
  updateAudio: (settings: Partial<AudioSettings>) => void
  updateSync: (settings: Partial<SyncSettings>) => void
  updateUI: (preferences: Partial<UIPreferences>) => void
  updatePrivacy: (settings: Partial<PrivacySettings>) => void
  
  completeOnboarding: () => void
  completeTutorialStep: (stepId: string) => void
  resetTutorial: () => void
  
  toggleBetaFeature: (feature: keyof PreferencesState['betaFeatures']) => void
  
  setDefaultBoxType: (type: 'idea' | 'script' | 'notes') => void
  addFavoriteFeature: (feature: string) => void
  removeFavoriteFeature: (feature: string) => void
  
  resetToDefaults: () => void
  exportSettings: () => string
  importSettings: (settingsJson: string) => void
}

const defaultPreferences: Omit<PreferencesState, 'updateNotifications' | 'updateAudio' | 'updateSync' | 'updateUI' | 'updatePrivacy' | 'completeOnboarding' | 'completeTutorialStep' | 'resetTutorial' | 'toggleBetaFeature' | 'setDefaultBoxType' | 'addFavoriteFeature' | 'removeFavoriteFeature' | 'resetToDefaults' | 'exportSettings' | 'importSettings'> = {
  notifications: {
    enabled: true,
    dailyReminders: true,
    goalReminders: true,
    streakReminders: true,
    achievementNotifications: true,
    quietHours: {
      enabled: true,
      startTime: '22:00',
      endTime: '08:00'
    }
  },
  audio: {
    defaultQuality: 'medium',
    maxRecordingDuration: 15,
    autoTranscribe: false,
    noiseReduction: true
  },
  sync: {
    autoSync: true,
    wifiOnly: true,
    syncInterval: 30,
    backupToCloud: true
  },
  ui: {
    theme: 'system',
    colorScheme: 'purple',
    fontSize: 'medium',
    compactMode: false,
    showTutorialTips: true
  },
  privacy: {
    analyticsEnabled: true,
    crashReportingEnabled: true,
    usageDataSharing: true,
    biometricAuth: false
  },
  hasCompletedOnboarding: false,
  tutorialStepsCompleted: [],
  betaFeatures: {
    aiContentGeneration: false,
    advancedAnalytics: false,
    collaborativeEditing: false
  },
  defaultBoxType: 'idea',
  favoriteFeatures: []
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set, get) => ({
      ...defaultPreferences,

      updateNotifications: (settings: Partial<NotificationSettings>) => {
        const state = get()
        set({
          notifications: {
            ...state.notifications,
            ...settings,
            quietHours: {
              ...state.notifications.quietHours,
              ...(settings.quietHours || {})
            }
          }
        })
      },

      updateAudio: (settings: Partial<AudioSettings>) => {
        const state = get()
        set({
          audio: {
            ...state.audio,
            ...settings
          }
        })
      },

      updateSync: (settings: Partial<SyncSettings>) => {
        const state = get()
        set({
          sync: {
            ...state.sync,
            ...settings
          }
        })
      },

      updateUI: (preferences: Partial<UIPreferences>) => {
        const state = get()
        set({
          ui: {
            ...state.ui,
            ...preferences
          }
        })
      },

      updatePrivacy: (settings: Partial<PrivacySettings>) => {
        const state = get()
        set({
          privacy: {
            ...state.privacy,
            ...settings
          }
        })
      },

      completeOnboarding: () => {
        set({ hasCompletedOnboarding: true })
        MMKVStorageService.setOnboardingCompleted(true)
      },

      completeTutorialStep: (stepId: string) => {
        const state = get()
        if (!state.tutorialStepsCompleted.includes(stepId)) {
          set({
            tutorialStepsCompleted: [...state.tutorialStepsCompleted, stepId]
          })
        }
      },

      resetTutorial: () => {
        set({ 
          tutorialStepsCompleted: [],
          ui: {
            ...get().ui,
            showTutorialTips: true
          }
        })
      },

      toggleBetaFeature: (feature: keyof PreferencesState['betaFeatures']) => {
        const state = get()
        set({
          betaFeatures: {
            ...state.betaFeatures,
            [feature]: !state.betaFeatures[feature]
          }
        })
      },

      setDefaultBoxType: (type: 'idea' | 'script' | 'notes') => {
        set({ defaultBoxType: type })
      },

      addFavoriteFeature: (feature: string) => {
        const state = get()
        if (!state.favoriteFeatures.includes(feature)) {
          set({
            favoriteFeatures: [...state.favoriteFeatures, feature]
          })
        }
      },

      removeFavoriteFeature: (feature: string) => {
        const state = get()
        set({
          favoriteFeatures: state.favoriteFeatures.filter(f => f !== feature)
        })
      },

      resetToDefaults: () => {
        set({
          ...defaultPreferences,
          hasCompletedOnboarding: get().hasCompletedOnboarding // Keep onboarding status
        })
      },

      exportSettings: () => {
        const state = get()
        const exportData = {
          notifications: state.notifications,
          audio: state.audio,
          sync: state.sync,
          ui: state.ui,
          privacy: state.privacy,
          betaFeatures: state.betaFeatures,
          defaultBoxType: state.defaultBoxType,
          favoriteFeatures: state.favoriteFeatures,
          exportedAt: new Date().toISOString()
        }
        return JSON.stringify(exportData, null, 2)
      },

      importSettings: (settingsJson: string) => {
        try {
          const imported = JSON.parse(settingsJson)
          const state = get()
          
          set({
            notifications: { ...state.notifications, ...(imported.notifications || {}) },
            audio: { ...state.audio, ...(imported.audio || {}) },
            sync: { ...state.sync, ...(imported.sync || {}) },
            ui: { ...state.ui, ...(imported.ui || {}) },
            privacy: { ...state.privacy, ...(imported.privacy || {}) },
            betaFeatures: { ...state.betaFeatures, ...(imported.betaFeatures || {}) },
            defaultBoxType: imported.defaultBoxType || state.defaultBoxType,
            favoriteFeatures: imported.favoriteFeatures || state.favoriteFeatures
          })
        } catch (error) {
          throw new Error('Invalid settings format')
        }
      }
    }),
    {
      name: 'preferences-storage',
      storage: createJSONStorage(() => ({
        getItem: (key: string) => MMKVStorageService.getSetting(key),
        setItem: (key: string, value: string) => MMKVStorageService.setSetting(key, value),
        removeItem: (key: string) => MMKVStorageService.removeSetting(key),
      })),
    }
  )
)
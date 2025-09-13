// Store composition and exports
export { useAuthStore } from './auth-store'
export { useBoxesStore } from './boxes-store'
export { useProgressStore } from './progress-store'
export { usePreferencesStore } from './preferences-store'

// Combined store hook for accessing multiple stores
export const useAppStore = () => ({
  auth: useAuthStore(),
  boxes: useBoxesStore(),
  progress: useProgressStore(),
  preferences: usePreferencesStore(),
})

// Store selectors for performance optimization
export const authSelectors = {
  user: () => useAuthStore((state) => state.user),
  isAuthenticated: () => useAuthStore((state) => state.isAuthenticated),
  isLoading: () => useAuthStore((state) => state.isLoading),
  error: () => useAuthStore((state) => state.error),
}

export const boxesSelectors = {
  boxes: () => useBoxesStore((state) => state.boxes),
  currentBox: () => useBoxesStore((state) => state.currentBox),
  isLoading: () => useBoxesStore((state) => state.isLoading),
  recentBoxes: (limit?: number) => useBoxesStore((state) => state.getRecentBoxes(limit)),
  boxesByStatus: (status: string) => useBoxesStore((state) => state.getBoxesByStatus(status as any)),
}

export const progressSelectors = {
  todayProgress: () => useProgressStore((state) => state.getTodayProgress()),
  streakData: () => useProgressStore((state) => state.getStreakData()),
  achievements: () => useProgressStore((state) => state.achievements),
  newAchievements: () => useProgressStore((state) => state.getNewAchievements()),
  goals: () => useProgressStore((state) => state.goals),
}

export const preferencesSelectors = {
  theme: () => usePreferencesStore((state) => state.ui.theme),
  notifications: () => usePreferencesStore((state) => state.notifications),
  hasCompletedOnboarding: () => usePreferencesStore((state) => state.hasCompletedOnboarding),
  betaFeatures: () => usePreferencesStore((state) => state.betaFeatures),
}

// Store actions for performance optimization
export const authActions = {
  signIn: () => useAuthStore((state) => state.signIn),
  signUp: () => useAuthStore((state) => state.signUp),
  signOut: () => useAuthStore((state) => state.signOut),
  signInWithGoogle: () => useAuthStore((state) => state.signInWithGoogle),
  signInWithApple: () => useAuthStore((state) => state.signInWithApple),
  clearError: () => useAuthStore((state) => state.clearError),
}

export const boxesActions = {
  createBox: () => useBoxesStore((state) => state.createBox),
  updateBox: () => useBoxesStore((state) => state.updateBox),
  deleteBox: () => useBoxesStore((state) => state.deleteBox),
  setCurrentBox: () => useBoxesStore((state) => state.setCurrentBox),
  addIdea: () => useBoxesStore((state) => state.addIdea),
  addRoughScript: () => useBoxesStore((state) => state.addRoughScript),
  addRefinedScript: () => useBoxesStore((state) => state.addRefinedScript),
  addNote: () => useBoxesStore((state) => state.addNote),
}

export const progressActions = {
  recordBoxCreated: () => useProgressStore((state) => state.recordBoxCreated),
  recordIdeaAdded: () => useProgressStore((state) => state.recordIdeaAdded),
  recordScriptWritten: () => useProgressStore((state) => state.recordScriptWritten),
  recordAudioRecorded: () => useProgressStore((state) => state.recordAudioRecorded),
  markAchievementAsSeen: () => useProgressStore((state) => state.markAchievementAsSeen),
  updateGoals: () => useProgressStore((state) => state.updateGoals),
}

export const preferencesActions = {
  updateNotifications: () => usePreferencesStore((state) => state.updateNotifications),
  updateUI: () => usePreferencesStore((state) => state.updateUI),
  updateAudio: () => usePreferencesStore((state) => state.updateAudio),
  completeOnboarding: () => usePreferencesStore((state) => state.completeOnboarding),
  toggleBetaFeature: () => usePreferencesStore((state) => state.toggleBetaFeature),
}
// Analytics utilities for tracking user behavior and app performance
import { Platform } from 'react-native'
import { AnalyticsEvent, UserProperties } from '@/types/global'

// Analytics providers (can be expanded to include multiple providers)
interface AnalyticsProvider {
  track: (event: AnalyticsEvent) => Promise<void>
  identify: (userId: string, properties: Partial<UserProperties>) => Promise<void>
  setUserProperties: (properties: Partial<UserProperties>) => Promise<void>
  reset: () => Promise<void>
}

// Mock analytics provider for development/testing
class MockAnalyticsProvider implements AnalyticsProvider {
  async track(event: AnalyticsEvent): Promise<void> {
    if (__DEV__) {
      console.log('📊 Analytics Event:', event)
    }
  }
  
  async identify(userId: string, properties: Partial<UserProperties>): Promise<void> {
    if (__DEV__) {
      console.log('👤 Analytics Identify:', { userId, properties })
    }
  }
  
  async setUserProperties(properties: Partial<UserProperties>): Promise<void> {
    if (__DEV__) {
      console.log('🔧 Analytics User Properties:', properties)
    }
  }
  
  async reset(): Promise<void> {
    if (__DEV__) {
      console.log('🔄 Analytics Reset')
    }
  }
}

// Firebase Analytics provider (for production)
class FirebaseAnalyticsProvider implements AnalyticsProvider {
  async track(event: AnalyticsEvent): Promise<void> {
    try {
      // Import Firebase Analytics dynamically
      const analytics = await import('@react-native-firebase/analytics')
      
      await analytics.default().logEvent(event.name, {
        ...event.properties,
        timestamp: event.timestamp || Date.now(),
        userId: event.userId,
        sessionId: event.sessionId,
        platform: Platform.OS,
      })
    } catch (error) {
      console.error('Firebase Analytics error:', error)
    }
  }
  
  async identify(userId: string, properties: Partial<UserProperties>): Promise<void> {
    try {
      const analytics = await import('@react-native-firebase/analytics')
      
      await analytics.default().setUserId(userId)
      if (properties) {
        await this.setUserProperties(properties)
      }
    } catch (error) {
      console.error('Firebase Analytics identify error:', error)
    }
  }
  
  async setUserProperties(properties: Partial<UserProperties>): Promise<void> {
    try {
      const analytics = await import('@react-native-firebase/analytics')
      
      // Firebase Analytics has specific user property naming rules
      const firebaseProperties: Record<string, any> = {}
      
      if (properties.plan) firebaseProperties.user_plan = properties.plan
      if (properties.platform) firebaseProperties.user_platform = properties.platform
      if (properties.version) firebaseProperties.app_version = properties.version
      if (properties.locale) firebaseProperties.user_locale = properties.locale
      if (properties.timezone) firebaseProperties.user_timezone = properties.timezone
      
      await analytics.default().setUserProperties(firebaseProperties)
    } catch (error) {
      console.error('Firebase Analytics user properties error:', error)
    }
  }
  
  async reset(): Promise<void> {
    try {
      const analytics = await import('@react-native-firebase/analytics')
      await analytics.default().resetAnalyticsData()
    } catch (error) {
      console.error('Firebase Analytics reset error:', error)
    }
  }
}

// Analytics manager
class AnalyticsManager {
  private providers: AnalyticsProvider[] = []
  private isEnabled = true
  private sessionId: string = this.generateSessionId()
  private userId?: string
  
  constructor() {
    this.initializeProviders()
  }
  
  private initializeProviders() {
    if (__DEV__) {
      this.providers.push(new MockAnalyticsProvider())
    } else {
      this.providers.push(new FirebaseAnalyticsProvider())
    }
  }
  
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2)}`
  }
  
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled
  }
  
  setUserId(userId: string) {
    this.userId = userId
  }
  
  async track(eventName: string, properties?: Record<string, any>): Promise<void> {
    if (!this.isEnabled) return
    
    const event: AnalyticsEvent = {
      name: eventName,
      properties,
      timestamp: Date.now(),
      userId: this.userId,
      sessionId: this.sessionId,
    }
    
    await Promise.all(
      this.providers.map(provider => 
        provider.track(event).catch(error => 
          console.error('Analytics provider error:', error)
        )
      )
    )
  }
  
  async identify(userId: string, properties?: Partial<UserProperties>): Promise<void> {
    if (!this.isEnabled) return
    
    this.userId = userId
    
    await Promise.all(
      this.providers.map(provider =>
        provider.identify(userId, properties).catch(error =>
          console.error('Analytics identify error:', error)
        )
      )
    )
  }
  
  async setUserProperties(properties: Partial<UserProperties>): Promise<void> {
    if (!this.isEnabled) return
    
    await Promise.all(
      this.providers.map(provider =>
        provider.setUserProperties(properties).catch(error =>
          console.error('Analytics user properties error:', error)
        )
      )
    )
  }
  
  async reset(): Promise<void> {
    this.userId = undefined
    this.sessionId = this.generateSessionId()
    
    if (!this.isEnabled) return
    
    await Promise.all(
      this.providers.map(provider =>
        provider.reset().catch(error =>
          console.error('Analytics reset error:', error)
        )
      )
    )
  }
}

// Singleton instance
export const analytics = new AnalyticsManager()

// Predefined event tracking functions
export const trackEvent = {
  // App lifecycle events
  appStart: () => analytics.track('app_start'),
  appBackground: () => analytics.track('app_background'),
  appForeground: () => analytics.track('app_foreground'),
  
  // Authentication events
  signUpStart: () => analytics.track('sign_up_start'),
  signUpComplete: (method: string) => analytics.track('sign_up_complete', { method }),
  signInStart: () => analytics.track('sign_in_start'),
  signInComplete: (method: string) => analytics.track('sign_in_complete', { method }),
  signOut: () => analytics.track('sign_out'),
  
  // Content creation events
  boxCreated: (type?: string) => analytics.track('box_created', { type }),
  boxUpdated: (boxId: string, changes: string[]) => analytics.track('box_updated', { boxId, changes }),
  boxDeleted: (boxId: string) => analytics.track('box_deleted', { boxId }),
  
  ideaAdded: (boxId: string, wordCount: number) => analytics.track('idea_added', { boxId, wordCount }),
  scriptWritten: (boxId: string, type: 'rough' | 'refined', wordCount: number) => 
    analytics.track('script_written', { boxId, type, wordCount }),
  noteAdded: (boxId: string, wordCount: number) => analytics.track('note_added', { boxId, wordCount }),
  
  // Audio events
  audioRecordingStart: (boxId: string) => analytics.track('audio_recording_start', { boxId }),
  audioRecordingComplete: (boxId: string, duration: number) => 
    analytics.track('audio_recording_complete', { boxId, duration }),
  audioPlayStart: (boxId: string) => analytics.track('audio_play_start', { boxId }),
  audioPlayComplete: (boxId: string, duration: number) => 
    analytics.track('audio_play_complete', { boxId, duration }),
  
  // AI events
  aiContentGeneration: (type: 'idea' | 'script' | 'improvement', success: boolean, model?: string) =>
    analytics.track('ai_content_generation', { type, success, model }),
  audioTranscription: (duration: number, success: boolean) =>
    analytics.track('audio_transcription', { duration, success }),
  
  // Navigation events
  screenView: (screenName: string) => analytics.track('screen_view', { screenName }),
  tabChange: (tabName: string) => analytics.track('tab_change', { tabName }),
  
  // Feature usage events
  searchUsed: (query: string, resultsCount: number) => 
    analytics.track('search_used', { query: query.length, resultsCount }),
  filterUsed: (filterType: string, filterValue: string) => 
    analytics.track('filter_used', { filterType, filterValue }),
  sortUsed: (sortField: string, sortDirection: string) => 
    analytics.track('sort_used', { sortField, sortDirection }),
  
  // Progress and achievements
  streakAchieved: (streakLength: number) => analytics.track('streak_achieved', { streakLength }),
  goalCompleted: (goalType: 'daily' | 'weekly' | 'monthly', goalValue: number) =>
    analytics.track('goal_completed', { goalType, goalValue }),
  achievementUnlocked: (achievementId: string, achievementType: string) =>
    analytics.track('achievement_unlocked', { achievementId, achievementType }),
  
  // Settings and preferences
  themeChanged: (theme: string) => analytics.track('theme_changed', { theme }),
  notificationToggled: (type: string, enabled: boolean) => 
    analytics.track('notification_toggled', { type, enabled }),
  goalUpdated: (goalType: string, oldValue: number, newValue: number) =>
    analytics.track('goal_updated', { goalType, oldValue, newValue }),
  
  // Subscription events
  subscriptionStart: (plan: string) => analytics.track('subscription_start', { plan }),
  subscriptionCancel: (plan: string, reason?: string) => 
    analytics.track('subscription_cancel', { plan, reason }),
  subscriptionRenew: (plan: string) => analytics.track('subscription_renew', { plan }),
  
  // Error events
  error: (errorType: string, errorMessage: string, errorCode?: string) =>
    analytics.track('error', { errorType, errorMessage, errorCode }),
  
  // Performance events
  appLaunchTime: (duration: number) => analytics.track('app_launch_time', { duration }),
  apiCallDuration: (endpoint: string, duration: number, success: boolean) =>
    analytics.track('api_call_duration', { endpoint, duration, success }),
  
  // Sharing events
  contentShared: (contentType: string, platform: string) => 
    analytics.track('content_shared', { contentType, platform }),
  
  // Onboarding events
  onboardingStart: () => analytics.track('onboarding_start'),
  onboardingComplete: (steps: number, duration: number) => 
    analytics.track('onboarding_complete', { steps, duration }),
  onboardingSkipped: (step: number) => analytics.track('onboarding_skipped', { step }),
}

// User properties helpers
export const setUserProperties = {
  plan: (plan: 'free' | 'pro' | 'team') => analytics.setUserProperties({ plan }),
  platform: (platform: 'ios' | 'android' | 'web') => analytics.setUserProperties({ platform }),
  version: (version: string) => analytics.setUserProperties({ version }),
  locale: (locale: string) => analytics.setUserProperties({ locale }),
  timezone: (timezone: string) => analytics.setUserProperties({ timezone }),
}

// Screen tracking helper
export const useScreenTracking = (screenName: string) => {
  const trackScreenView = () => {
    trackEvent.screenView(screenName)
  }
  
  return { trackScreenView }
}

// Performance timing helper
export const performanceTimer = (eventName: string) => {
  const startTime = Date.now()
  
  return {
    end: (success = true, additionalProperties?: Record<string, any>) => {
      const duration = Date.now() - startTime
      analytics.track(`${eventName}_duration`, {
        duration,
        success,
        ...additionalProperties,
      })
    },
  }
}

// Batch event tracking for offline scenarios
class EventBatcher {
  private events: AnalyticsEvent[] = []
  private batchSize = 50
  private flushInterval = 30000 // 30 seconds
  private timer?: NodeJS.Timeout
  
  constructor() {
    this.startTimer()
  }
  
  addEvent(event: AnalyticsEvent) {
    this.events.push(event)
    
    if (this.events.length >= this.batchSize) {
      this.flush()
    }
  }
  
  async flush() {
    if (this.events.length === 0) return
    
    const eventsToFlush = [...this.events]
    this.events = []
    
    // Send events in batch
    for (const event of eventsToFlush) {
      await analytics.track(event.name, event.properties)
    }
  }
  
  private startTimer() {
    this.timer = setInterval(() => {
      this.flush()
    }, this.flushInterval)
  }
  
  stop() {
    if (this.timer) {
      clearInterval(this.timer)
    }
    this.flush() // Flush remaining events
  }
}

export const eventBatcher = new EventBatcher()

// Privacy and consent helpers
export const privacyUtils = {
  enableAnalytics: () => analytics.setEnabled(true),
  disableAnalytics: () => analytics.setEnabled(false),
  resetUserData: () => analytics.reset(),
}

// Export the main analytics instance and utilities
export default analytics
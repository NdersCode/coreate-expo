import analytics from '@react-native-firebase/analytics'

export interface AnalyticsEvent {
  name: string
  parameters?: Record<string, any>
}

export class AnalyticsService {
  static async logEvent(eventName: string, parameters?: Record<string, any>) {
    try {
      await analytics().logEvent(eventName, parameters)
    } catch (error) {
      console.warn('Analytics event failed:', error)
    }
  }

  // User events
  static async logSignUp(method: string) {
    await this.logEvent('sign_up', { method })
  }

  static async logLogin(method: string) {
    await this.logEvent('login', { method })
  }

  static async logLogout() {
    await this.logEvent('logout')
  }

  // Content events
  static async logBoxCreated(boxType?: string) {
    await this.logEvent('box_created', { box_type: boxType })
  }

  static async logContentAdded(contentType: 'idea' | 'script' | 'notes') {
    await this.logEvent('content_added', { content_type: contentType })
  }

  static async logAudioRecorded(duration?: number) {
    await this.logEvent('audio_recorded', { 
      duration: duration ? Math.round(duration) : undefined 
    })
  }

  static async logScriptRefined() {
    await this.logEvent('script_refined')
  }

  // Progress events
  static async logStreakUpdated(streakCount: number) {
    await this.logEvent('streak_updated', { streak_count: streakCount })
  }

  static async logDailyGoalCompleted() {
    await this.logEvent('daily_goal_completed')
  }

  // Engagement events
  static async logScreenView(screenName: string) {
    await analytics().logScreenView({
      screen_name: screenName,
      screen_class: screenName,
    })
  }

  static async logShare(contentType: string) {
    await this.logEvent('share', { content_type: contentType })
  }

  static async logExport(format: string) {
    await this.logEvent('export', { format })
  }

  // Error events
  static async logError(error: string, context?: string) {
    await this.logEvent('error_occurred', { 
      error_message: error,
      context: context 
    })
  }

  // User properties
  static async setUserProperty(name: string, value: string) {
    try {
      await analytics().setUserProperty(name, value)
    } catch (error) {
      console.warn('Set user property failed:', error)
    }
  }

  static async setUserId(userId: string) {
    try {
      await analytics().setUserId(userId)
    } catch (error) {
      console.warn('Set user ID failed:', error)
    }
  }

  // Premium tracking
  static async logSubscriptionEvent(event: 'started' | 'cancelled' | 'renewed', plan?: string) {
    await this.logEvent('subscription_' + event, { plan })
  }

  static async logQuotaReached(quotaType: string) {
    await this.logEvent('quota_reached', { quota_type: quotaType })
  }
}
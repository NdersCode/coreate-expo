// Build-time and configuration constants
// This file contains constants used during build/configuration time
// For runtime app constants, see src/utils/constants.ts

import { Platform } from 'react-native'

// App metadata and build configuration
export const BUILD_CONFIG = {
  // App information
  APP_NAME: 'Coreate',
  APP_DISPLAY_NAME: 'Coreate - Content Creator',
  APP_DESCRIPTION: 'Professional content creation tool for creators',
  COMPANY_NAME: 'Coreate Inc.',
  
  // Version information
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
  MIN_OS_VERSION: {
    ios: '13.0',
    android: '21',
  },
  
  // Bundle/Package identifiers
  BUNDLE_ID: {
    development: 'com.coreate.dev',
    staging: 'com.coreate.staging',
    production: 'com.coreate.app',
  },
  
  // Deep linking
  URL_SCHEME: 'coreate',
  UNIVERSAL_LINK_DOMAIN: 'coreate.app',
  
  // Store information
  APP_STORE_ID: '123456789', // Replace with actual App Store ID
  GOOGLE_PLAY_ID: 'com.coreate.app',
} as const

// Firebase project configuration
export const FIREBASE_CONFIG = {
  // Project settings
  PROJECTS: {
    development: 'coreate-dev',
    staging: 'coreate-staging', 
    production: 'coreate-prod',
  },
  
  // Storage buckets
  STORAGE_BUCKETS: {
    development: 'coreate-dev.appspot.com',
    staging: 'coreate-staging.appspot.com',
    production: 'coreate-prod.appspot.com',
  },
  
  // Collections
  COLLECTIONS: {
    users: 'users',
    boxes: 'boxes',
    content: 'content',
    analytics: 'analytics',
    subscriptions: 'subscriptions',
    feedbacks: 'feedbacks',
  },
  
  // Storage paths
  STORAGE_PATHS: {
    audio: 'audio/',
    images: 'images/',
    documents: 'documents/',
    temp: 'temp/',
    user_content: 'users/{userId}/',
  },
} as const

// Feature flags and experimental features
export const FEATURE_CONFIG = {
  // Core features
  AUDIO_RECORDING: true,
  AI_CONTENT_GENERATION: true,
  OFFLINE_MODE: true,
  CLOUD_SYNC: true,
  
  // Premium features
  ADVANCED_ANALYTICS: true,
  UNLIMITED_BOXES: true,
  EXPORT_FEATURES: true,
  COLLABORATION: false, // Future feature
  
  // Experimental features (toggle based on environment)
  BETA_UI: __DEV__,
  NEW_ARCHITECTURE: true,
  PERFORMANCE_MONITORING: !__DEV__,
  
  // Platform-specific features
  IOS_WIDGETS: Platform.OS === 'ios',
  ANDROID_SHORTCUTS: Platform.OS === 'android',
  APPLE_SIGN_IN: Platform.OS === 'ios',
  GOOGLE_SIGN_IN: true,
} as const

// API configuration
export const API_CONFIG = {
  // Timeouts
  REQUEST_TIMEOUT: 30000, // 30 seconds
  UPLOAD_TIMEOUT: 120000, // 2 minutes
  
  // Retry configuration
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000, // 1 second
  
  // Rate limiting
  RATE_LIMIT: {
    requests_per_minute: 60,
    uploads_per_hour: 100,
  },
  
  // API versions
  VERSION: 'v1',
  
  // Endpoints base paths
  ENDPOINTS: {
    AUTH: '/auth',
    USERS: '/users',
    BOXES: '/boxes',
    CONTENT: '/content',
    AI: '/ai',
    ANALYTICS: '/analytics',
    SUBSCRIPTIONS: '/subscriptions',
    UPLOADS: '/uploads',
  },
} as const

// Storage and cache configuration
export const STORAGE_CONFIG = {
  // Local storage keys (MMKV)
  KEYS: {
    USER_SESSION: 'user_session',
    APP_PREFERENCES: 'app_preferences',
    CACHED_DATA: 'cached_data',
    DRAFT_CONTENT: 'draft_content',
    OFFLINE_QUEUE: 'offline_queue',
    ANALYTICS_BUFFER: 'analytics_buffer',
  },
  
  // Cache TTL (Time To Live) in milliseconds
  CACHE_TTL: {
    USER_DATA: 24 * 60 * 60 * 1000, // 24 hours
    APP_CONFIG: 60 * 60 * 1000, // 1 hour
    CONTENT_LIST: 10 * 60 * 1000, // 10 minutes
    ANALYTICS: 5 * 60 * 1000, // 5 minutes
  },
  
  // Storage limits
  MAX_STORAGE: {
    AUDIO_FILES: 500 * 1024 * 1024, // 500MB
    CACHED_DATA: 100 * 1024 * 1024, // 100MB
    OFFLINE_QUEUE: 50 * 1024 * 1024, // 50MB
  },
} as const

// Analytics and monitoring configuration
export const ANALYTICS_CONFIG = {
  // Events batching
  BATCH_SIZE: 10,
  BATCH_TIMEOUT: 5000, // 5 seconds
  
  // Event types
  EVENT_TYPES: {
    USER_ACTION: 'user_action',
    SCREEN_VIEW: 'screen_view',
    ERROR: 'error',
    PERFORMANCE: 'performance',
    BUSINESS: 'business',
  },
  
  // Custom dimensions
  CUSTOM_DIMENSIONS: {
    USER_PLAN: 'user_plan',
    CONTENT_TYPE: 'content_type',
    DEVICE_TYPE: 'device_type',
    APP_VERSION: 'app_version',
  },
  
  // Sampling rates (0.0 to 1.0)
  SAMPLING_RATES: {
    PERFORMANCE: __DEV__ ? 1.0 : 0.1,
    USER_EVENTS: 1.0,
    ERRORS: 1.0,
    DEBUG_LOGS: __DEV__ ? 1.0 : 0.0,
  },
} as const

// UI and design system configuration
export const UI_CONFIG = {
  // Animation durations (milliseconds)
  ANIMATION_DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  
  // Breakpoints for responsive design
  BREAKPOINTS: {
    PHONE: 0,
    TABLET: 768,
    DESKTOP: 1024,
  },
  
  // Touch targets (following iOS HIG)
  TOUCH_TARGET_SIZE: 44,
  
  // Safe area handling
  SAFE_AREA: {
    TOP: Platform.OS === 'ios' ? 44 : 24,
    BOTTOM: Platform.OS === 'ios' ? 34 : 0,
  },
} as const

// Content creation limits and configuration
export const CONTENT_CONFIG = {
  // Text limits
  LIMITS: {
    BOX_TITLE: 100,
    BOX_DESCRIPTION: 500,
    IDEA_CONTENT: 2000,
    SCRIPT_CONTENT: 10000,
    NOTE_CONTENT: 5000,
    CAPTION_CONTENT: 280, // Twitter-like limit
  },
  
  // Audio configuration
  AUDIO: {
    MAX_DURATION: 300, // 5 minutes in seconds
    SAMPLE_RATE: 44100,
    BIT_DEPTH: 16,
    CHANNELS: 1, // Mono
    FORMAT: Platform.OS === 'ios' ? 'aac' : 'mp3',
  },
  
  // AI generation limits
  AI_LIMITS: {
    FREE_TIER: {
      GENERATIONS_PER_DAY: 10,
      MAX_TOKENS: 1000,
    },
    PRO_TIER: {
      GENERATIONS_PER_DAY: 100,
      MAX_TOKENS: 4000,
    },
  },
} as const

// Security and privacy configuration
export const SECURITY_CONFIG = {
  // Encryption
  ENCRYPTION: {
    ALGORITHM: 'AES-256-GCM',
    KEY_LENGTH: 32,
  },
  
  // Session management
  SESSION: {
    TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
    REFRESH_THRESHOLD: 60 * 60 * 1000, // 1 hour before expiry
  },
  
  // Privacy settings
  PRIVACY: {
    ANALYTICS_OPT_OUT: false,
    CRASH_REPORTING_OPT_OUT: false,
    PERSONALIZED_ADS: false,
  },
} as const

// Export all configurations
export default {
  BUILD_CONFIG,
  FIREBASE_CONFIG,
  FEATURE_CONFIG,
  API_CONFIG,
  STORAGE_CONFIG,
  ANALYTICS_CONFIG,
  UI_CONFIG,
  CONTENT_CONFIG,
  SECURITY_CONFIG,
} as const

// Helper functions for configuration
export const getEnvironmentConfig = (env: 'development' | 'staging' | 'production') => ({
  bundleId: BUILD_CONFIG.BUNDLE_ID[env],
  firebaseProject: FIREBASE_CONFIG.PROJECTS[env],
  storageBucket: FIREBASE_CONFIG.STORAGE_BUCKETS[env],
})

export const isFeatureEnabled = (feature: keyof typeof FEATURE_CONFIG): boolean => {
  return FEATURE_CONFIG[feature] as boolean
}

export const getContentLimit = (type: keyof typeof CONTENT_CONFIG.LIMITS): number => {
  return CONTENT_CONFIG.LIMITS[type]
}
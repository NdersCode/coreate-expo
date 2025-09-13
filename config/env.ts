// Environment configuration with type safety and validation
import { Platform } from 'react-native'

// Environment types
type Environment = 'development' | 'staging' | 'production'

interface EnvironmentConfig {
  API_URL: string
  FIREBASE_CONFIG: {
    apiKey: string
    authDomain: string
    projectId: string
    storageBucket: string
    messagingSenderId: string
    appId: string
  }
  ANALYTICS_ENABLED: boolean
  DEBUG_MODE: boolean
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error'
  FEATURE_FLAGS: {
    AI_CONTENT_GENERATION: boolean
    ADVANCED_ANALYTICS: boolean
    BETA_FEATURES: boolean
    OFFLINE_MODE: boolean
  }
  EXTERNAL_SERVICES: {
    GEMINI_API_KEY: string | null
    OPENAI_API_KEY: string | null
  }
  PLATFORM_SPECIFIC: {
    ios: {
      BUNDLE_ID: string
      TEAM_ID?: string
    }
    android: {
      PACKAGE_NAME: string
    }
  }
}

// Validate required environment variables
const validateEnvVar = (key: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value
}

// Get current environment
const getCurrentEnvironment = (): Environment => {
  if (__DEV__) return 'development'
  
  // Check if it's a staging build (you can customize this logic)
  if (process.env.EXPO_PUBLIC_ENVIRONMENT === 'staging') return 'staging'
  
  return 'production'
}

// Environment-specific configurations
const configurations: Record<Environment, EnvironmentConfig> = {
  development: {
    API_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000',
    FIREBASE_CONFIG: {
      apiKey: validateEnvVar('EXPO_PUBLIC_FIREBASE_API_KEY', process.env.EXPO_PUBLIC_FIREBASE_API_KEY),
      authDomain: validateEnvVar('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN),
      projectId: validateEnvVar('EXPO_PUBLIC_FIREBASE_PROJECT_ID', process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID),
      storageBucket: validateEnvVar('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET),
      messagingSenderId: validateEnvVar('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
      appId: validateEnvVar('EXPO_PUBLIC_FIREBASE_APP_ID', process.env.EXPO_PUBLIC_FIREBASE_APP_ID),
    },
    ANALYTICS_ENABLED: false,
    DEBUG_MODE: true,
    LOG_LEVEL: 'debug',
    FEATURE_FLAGS: {
      AI_CONTENT_GENERATION: true,
      ADVANCED_ANALYTICS: false,
      BETA_FEATURES: true,
      OFFLINE_MODE: true,
    },
    EXTERNAL_SERVICES: {
      GEMINI_API_KEY: process.env.EXPO_PUBLIC_GEMINI_API_KEY || null,
      OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY || null,
    },
    PLATFORM_SPECIFIC: {
      ios: {
        BUNDLE_ID: 'com.coreate.dev',
        TEAM_ID: process.env.EXPO_PUBLIC_APPLE_TEAM_ID,
      },
      android: {
        PACKAGE_NAME: 'com.coreate.dev',
      },
    },
  },
  
  staging: {
    API_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://staging-api.coreate.app',
    FIREBASE_CONFIG: {
      apiKey: validateEnvVar('EXPO_PUBLIC_FIREBASE_API_KEY', process.env.EXPO_PUBLIC_FIREBASE_API_KEY),
      authDomain: validateEnvVar('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN),
      projectId: validateEnvVar('EXPO_PUBLIC_FIREBASE_PROJECT_ID', process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID),
      storageBucket: validateEnvVar('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET),
      messagingSenderId: validateEnvVar('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
      appId: validateEnvVar('EXPO_PUBLIC_FIREBASE_APP_ID', process.env.EXPO_PUBLIC_FIREBASE_APP_ID),
    },
    ANALYTICS_ENABLED: true,
    DEBUG_MODE: false,
    LOG_LEVEL: 'info',
    FEATURE_FLAGS: {
      AI_CONTENT_GENERATION: true,
      ADVANCED_ANALYTICS: true,
      BETA_FEATURES: true,
      OFFLINE_MODE: true,
    },
    EXTERNAL_SERVICES: {
      GEMINI_API_KEY: process.env.EXPO_PUBLIC_GEMINI_API_KEY || null,
      OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY || null,
    },
    PLATFORM_SPECIFIC: {
      ios: {
        BUNDLE_ID: 'com.coreate.staging',
        TEAM_ID: process.env.EXPO_PUBLIC_APPLE_TEAM_ID,
      },
      android: {
        PACKAGE_NAME: 'com.coreate.staging',
      },
    },
  },
  
  production: {
    API_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://api.coreate.app',
    FIREBASE_CONFIG: {
      apiKey: validateEnvVar('EXPO_PUBLIC_FIREBASE_API_KEY', process.env.EXPO_PUBLIC_FIREBASE_API_KEY),
      authDomain: validateEnvVar('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN),
      projectId: validateEnvVar('EXPO_PUBLIC_FIREBASE_PROJECT_ID', process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID),
      storageBucket: validateEnvVar('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET),
      messagingSenderId: validateEnvVar('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
      appId: validateEnvVar('EXPO_PUBLIC_FIREBASE_APP_ID', process.env.EXPO_PUBLIC_FIREBASE_APP_ID),
    },
    ANALYTICS_ENABLED: true,
    DEBUG_MODE: false,
    LOG_LEVEL: 'error',
    FEATURE_FLAGS: {
      AI_CONTENT_GENERATION: true,
      ADVANCED_ANALYTICS: true,
      BETA_FEATURES: false,
      OFFLINE_MODE: true,
    },
    EXTERNAL_SERVICES: {
      GEMINI_API_KEY: validateEnvVar('EXPO_PUBLIC_GEMINI_API_KEY', process.env.EXPO_PUBLIC_GEMINI_API_KEY),
      OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY || null,
    },
    PLATFORM_SPECIFIC: {
      ios: {
        BUNDLE_ID: 'com.coreate.app',
        TEAM_ID: validateEnvVar('EXPO_PUBLIC_APPLE_TEAM_ID', process.env.EXPO_PUBLIC_APPLE_TEAM_ID),
      },
      android: {
        PACKAGE_NAME: 'com.coreate.app',
      },
    },
  },
}

// Get current environment configuration
const currentEnvironment = getCurrentEnvironment()
const config = configurations[currentEnvironment]

// Validate configuration
try {
  // Basic validation - ensure required config exists
  if (!config.API_URL) {
    throw new Error('API_URL is required')
  }
  
  if (!config.FIREBASE_CONFIG.apiKey) {
    throw new Error('Firebase API key is required')
  }
  
  if (config.LOG_LEVEL) {
    console.log(`🚀 Environment: ${currentEnvironment}`)
    console.log(`🔧 API URL: ${config.API_URL}`)
    console.log(`🔥 Firebase Project: ${config.FIREBASE_CONFIG.projectId}`)
    console.log(`📱 Platform: ${Platform.OS}`)
  }
} catch (error) {
  console.error('❌ Environment configuration error:', error)
  throw error
}

// Export current environment config
export default config

// Export specific configurations for testing or advanced usage
export { configurations, getCurrentEnvironment }

// Export types
export type { Environment, EnvironmentConfig }

// Helper functions
export const isProduction = () => currentEnvironment === 'production'
export const isDevelopment = () => currentEnvironment === 'development'
export const isStaging = () => currentEnvironment === 'staging'

// Feature flag helpers
export const isFeatureEnabled = (feature: keyof typeof config.FEATURE_FLAGS): boolean => {
  return config.FEATURE_FLAGS[feature]
}

// Platform-specific config helpers
export const getPlatformConfig = () => {
  return Platform.OS === 'ios' 
    ? config.PLATFORM_SPECIFIC.ios 
    : config.PLATFORM_SPECIFIC.android
}

// API helpers
export const getApiUrl = (endpoint: string = '') => {
  const baseUrl = config.API_URL.endsWith('/') 
    ? config.API_URL.slice(0, -1) 
    : config.API_URL
  
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  
  return `${baseUrl}${path}`
}
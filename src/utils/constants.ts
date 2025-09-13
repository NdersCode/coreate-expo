export const APP_CONFIG = {
  NAME: 'Coreate',
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
} as const

export const API_ENDPOINTS = {
  BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://api.coreate.app',
  AUTH: '/auth',
  BOXES: '/boxes',
  CONTENT: '/content',
  USERS: '/users',
} as const

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences',
  DRAFT_CONTENT: 'draft_content',
  OFFLINE_DATA: 'offline_data',
} as const

export const LIMITS = {
  FREE_BOXES_LIMIT: 3,
  PRO_BOXES_LIMIT: 100,
  MAX_CONTENT_LENGTH: 10000,
  MAX_AUDIO_DURATION: 300, // 5 minutes in seconds
} as const

export const THEME_COLORS = {
  PRIMARY: '#6B46C1',
  PRIMARY_LIGHT: '#8B5CF6',
  PRIMARY_DARK: '#5B21B6',
  SUCCESS: '#10B981',
  ERROR: '#EF4444',
  WARNING: '#F59E0B',
} as const
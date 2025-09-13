// API response and request types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: ApiError
  message?: string
  timestamp: number
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, any>
  statusCode: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
  }
}

// Authentication API types
export interface SignInRequest {
  email: string
  password: string
}

export interface SignUpRequest {
  email: string
  password: string
  displayName: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    displayName: string | null
    photoURL: string | null
    isPremium: boolean
    createdAt: string
    lastActiveAt: string
  }
  tokens: {
    accessToken: string
    refreshToken: string
    expiresAt: number
  }
}

export interface RefreshTokenRequest {
  refreshToken: string
}

// User API types
export interface UpdateUserRequest {
  displayName?: string
  photoURL?: string
  preferences?: Record<string, any>
}

export interface UserProfile {
  id: string
  email: string
  displayName: string | null
  photoURL: string | null
  isPremium: boolean
  subscription?: {
    plan: 'free' | 'pro' | 'team'
    status: 'active' | 'canceled' | 'expired'
    expiresAt?: string
  }
  stats: {
    totalBoxes: number
    totalIdeas: number
    totalScripts: number
    totalAudioMinutes: number
    currentStreak: number
    longestStreak: number
  }
  createdAt: string
  lastActiveAt: string
}

// Content API types
export interface CreateBoxRequest {
  title: string
  type?: 'idea' | 'script' | 'notes'
  description?: string
}

export interface UpdateBoxRequest {
  title?: string
  status?: 'idea' | 'scripted' | 'recorded' | 'completed'
  description?: string
}

export interface BoxResponse {
  id: string
  title: string
  status: 'idea' | 'scripted' | 'recorded' | 'completed'
  description?: string
  createdAt: string
  updatedAt: string
  author: {
    id: string
    displayName: string | null
  }
  stats: {
    ideasCount: number
    scriptsCount: number
    notesCount: number
    audioMinutes: number
  }
}

// AI API types
export interface GenerateContentRequest {
  prompt: string
  type: 'idea' | 'script' | 'improvement'
  context?: {
    existingContent?: string
    targetAudience?: string
    platform?: string
    tone?: string
    length?: 'short' | 'medium' | 'long'
  }
  options?: {
    temperature?: number
    maxTokens?: number
    model?: string
  }
}

export interface GenerateContentResponse {
  content: string
  usage: {
    inputTokens: number
    outputTokens: number
    totalTokens: number
  }
  model: string
  finishReason: 'completed' | 'length' | 'content_filter'
}

export interface TranscriptionRequest {
  audioUrl: string
  language?: string
  options?: {
    model?: string
    temperature?: number
    prompt?: string
  }
}

export interface TranscriptionResponse {
  text: string
  language: string
  confidence?: number
  duration?: number
  segments?: Array<{
    id: number
    start: number
    end: number
    text: string
    confidence?: number
  }>
}

// Analytics API types
export interface AnalyticsEventRequest {
  event: string
  properties?: Record<string, any>
  timestamp?: number
  userId?: string
  sessionId?: string
}

export interface AnalyticsResponse {
  eventId: string
  processed: boolean
}

// Subscription API types
export interface SubscriptionPlan {
  id: string
  name: string
  price: {
    monthly: number
    yearly: number
    currency: string
  }
  features: string[]
  limits: {
    boxes: number | 'unlimited'
    aiGenerations: number | 'unlimited'
    audioMinutes: number | 'unlimited'
    cloudStorage: number | 'unlimited' // in GB
  }
}

export interface CreateSubscriptionRequest {
  planId: string
  paymentMethodId: string
  billingCycle: 'monthly' | 'yearly'
}

export interface SubscriptionResponse {
  id: string
  plan: SubscriptionPlan
  status: 'active' | 'canceled' | 'expired' | 'past_due'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  createdAt: string
}

// Error handling types
export interface ValidationError {
  field: string
  message: string
  code: string
}

export interface ApiErrorResponse extends ApiResponse {
  error: ApiError
  validationErrors?: ValidationError[]
}

// File upload types
export interface UploadRequest {
  file: File | Blob
  type: 'audio' | 'image' | 'document'
  metadata?: Record<string, any>
}

export interface UploadResponse {
  id: string
  url: string
  filename: string
  size: number
  mimeType: string
  uploadedAt: string
}

// Search and filter types
export interface SearchRequest {
  query: string
  filters?: {
    type?: ('idea' | 'script' | 'notes')[]
    status?: ('idea' | 'scripted' | 'recorded' | 'completed')[]
    dateRange?: {
      start: string
      end: string
    }
    tags?: string[]
  }
  sort?: {
    field: 'createdAt' | 'updatedAt' | 'title' | 'relevance'
    direction: 'asc' | 'desc'
  }
  pagination?: {
    page: number
    limit: number
  }
}

export interface SearchResponse {
  results: BoxResponse[]
  total: number
  query: string
  suggestions?: string[]
  facets?: {
    types: Array<{ value: string; count: number }>
    statuses: Array<{ value: string; count: number }>
    tags: Array<{ value: string; count: number }>
  }
}
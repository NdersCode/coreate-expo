// Global type definitions used throughout the app

// Environment types
export type Environment = 'development' | 'staging' | 'production'

// Theme types
export type Theme = 'light' | 'dark' | 'system'
export type ColorScheme = 'purple' | 'blue' | 'green' | 'orange'

// Status types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'
export type NetworkState = 'online' | 'offline' | 'reconnecting'

// Common UI types
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Variant = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success' | 'warning' | 'ghost'
export type Position = 'top' | 'bottom' | 'left' | 'right' | 'center'
export type Alignment = 'start' | 'center' | 'end' | 'stretch'
export type Direction = 'horizontal' | 'vertical'
export type Orientation = 'portrait' | 'landscape'

// Input types
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
export type InputState = 'default' | 'focused' | 'error' | 'disabled'

// Media types
export type MediaType = 'image' | 'audio' | 'video' | 'document'
export type AudioFormat = 'mp3' | 'wav' | 'aac' | 'm4a' | 'mp4'
export type ImageFormat = 'jpg' | 'jpeg' | 'png' | 'gif' | 'webp' | 'svg'

// File types
export interface FileInfo {
  id: string
  name: string
  size: number
  type: string
  url: string
  createdAt: number
  updatedAt: number
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
  speed?: number // bytes per second
}

// Error types
export interface AppError {
  code: string
  message: string
  details?: Record<string, any>
  timestamp: number
  context?: string
}

export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical'

// Analytics types
export interface AnalyticsEvent {
  name: string
  properties?: Record<string, any>
  timestamp?: number
  userId?: string
  sessionId?: string
}

export interface UserProperties {
  userId: string
  plan: 'free' | 'pro' | 'team'
  platform: 'ios' | 'android' | 'web'
  version: string
  locale: string
  timezone: string
}

// Notification types
export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  duration?: number
  actions?: Array<{
    label: string
    action: () => void
  }>
  createdAt: number
}

// Permission types
export type Permission = 'camera' | 'microphone' | 'notifications' | 'location' | 'contacts' | 'photos'
export type PermissionStatus = 'granted' | 'denied' | 'undetermined' | 'restricted'

// Device types
export interface DeviceInfo {
  platform: 'ios' | 'android' | 'web'
  version: string
  model?: string
  manufacturer?: string
  isTablet: boolean
  screenWidth: number
  screenHeight: number
  hasNotch: boolean
  hasDynamicIsland: boolean
}

// Accessibility types
export type AccessibilityRole = 'button' | 'link' | 'text' | 'image' | 'header' | 'list' | 'listitem' | 'none'
export type AccessibilityState = 'disabled' | 'selected' | 'checked' | 'busy' | 'expanded'

// Animation types
export type AnimationType = 'fade' | 'slide' | 'scale' | 'rotate' | 'bounce' | 'elastic'
export type EasingFunction = 'linear' | 'ease' | 'easeIn' | 'easeOut' | 'easeInOut'

export interface AnimationConfig {
  type: AnimationType
  duration: number
  easing?: EasingFunction
  delay?: number
  loop?: boolean | number
}

// Layout types
export interface Dimensions {
  width: number
  height: number
}

export interface Insets {
  top: number
  right: number
  bottom: number
  left: number
}

export interface Spacing {
  margin?: number | string
  marginTop?: number | string
  marginRight?: number | string
  marginBottom?: number | string
  marginLeft?: number | string
  padding?: number | string
  paddingTop?: number | string
  paddingRight?: number | string
  paddingBottom?: number | string
  paddingLeft?: number | string
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// Time and date types
export type TimeFormat = '12h' | '24h'
export type DateFormat = 'short' | 'medium' | 'long' | 'full'
export type RelativeTime = 'now' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year'

// Sorting and filtering types
export type SortDirection = 'asc' | 'desc'
export interface SortConfig<T = string> {
  field: T
  direction: SortDirection
}

export interface FilterConfig<T = any> {
  field: string
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'in'
  value: T
}

// Form types
export type FieldType = 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'file' | 'hidden'

export interface FieldError {
  message: string
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom'
}

export interface FormField {
  name: string
  type: FieldType
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  options?: Array<{ label: string; value: any }>
  validation?: {
    required?: boolean
    minLength?: number
    maxLength?: number
    pattern?: RegExp
    custom?: (value: any) => string | null
  }
}

// API types
export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
export type ContentType = 'application/json' | 'multipart/form-data' | 'application/x-www-form-urlencoded'

export interface RequestConfig {
  method: HTTPMethod
  url: string
  headers?: Record<string, string>
  data?: any
  params?: Record<string, any>
  timeout?: number
}

// Feature flag types
export interface FeatureFlags {
  aiContentGeneration: boolean
  advancedAnalytics: boolean
  collaborativeEditing: boolean
  betaUI: boolean
  experimentalFeatures: boolean
}

// Subscription types
export type PlanType = 'free' | 'pro' | 'team' | 'enterprise'
export type BillingInterval = 'monthly' | 'yearly'
export type SubscriptionStatus = 'active' | 'canceled' | 'expired' | 'past_due' | 'unpaid'

// Export utility type for component props
export type ComponentProps<T> = T extends React.ComponentType<infer P> ? P : never

// Generic response wrapper
export interface APIResponse<T = any> {
  data: T
  success: boolean
  message?: string
  error?: string
  timestamp: number
}
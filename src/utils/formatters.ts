// Formatting utilities for display
import { RelativeTime, TimeFormat, DateFormat } from '@/types/global'

// Date and time formatting
export const formatDate = (
  date: Date | string | number,
  format: DateFormat = 'medium',
  locale: string = 'en-US'
): string => {
  const dateObj = new Date(date)
  
  const formatOptions: Record<DateFormat, Intl.DateTimeFormatOptions> = {
    short: { month: 'numeric', day: 'numeric', year: '2-digit' },
    medium: { month: 'short', day: 'numeric', year: 'numeric' },
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  }
  
  return new Intl.DateTimeFormat(locale, formatOptions[format]).format(dateObj)
}

export const formatTime = (
  date: Date | string | number,
  format: TimeFormat = '12h',
  locale: string = 'en-US'
): string => {
  const dateObj = new Date(date)
  
  const hour12 = format === '12h'
  
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12,
  }).format(dateObj)
}

export const formatDateTime = (
  date: Date | string | number,
  dateFormat: DateFormat = 'medium',
  timeFormat: TimeFormat = '12h',
  locale: string = 'en-US'
): string => {
  const formattedDate = formatDate(date, dateFormat, locale)
  const formattedTime = formatTime(date, timeFormat, locale)
  return `${formattedDate} at ${formattedTime}`
}

// Relative time formatting (e.g., "2 hours ago", "in 3 days")
export const formatRelativeTime = (
  date: Date | string | number,
  locale: string = 'en-US'
): string => {
  const now = new Date()
  const targetDate = new Date(date)
  const diffMs = targetDate.getTime() - now.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)
  const diffWeeks = Math.floor(diffDays / 7)
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffDays / 365)
  
  if (Math.abs(diffSeconds) < 60) {
    return 'just now'
  } else if (Math.abs(diffMinutes) < 60) {
    return `${Math.abs(diffMinutes)} minute${Math.abs(diffMinutes) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  } else if (Math.abs(diffHours) < 24) {
    return `${Math.abs(diffHours)} hour${Math.abs(diffHours) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  } else if (Math.abs(diffDays) < 7) {
    return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  } else if (Math.abs(diffWeeks) < 4) {
    return `${Math.abs(diffWeeks)} week${Math.abs(diffWeeks) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  } else if (Math.abs(diffMonths) < 12) {
    return `${Math.abs(diffMonths)} month${Math.abs(diffMonths) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  } else {
    return `${Math.abs(diffYears)} year${Math.abs(diffYears) !== 1 ? 's' : ''} ${diffMs < 0 ? 'ago' : 'from now'}`
  }
}

// Duration formatting (e.g., "2h 30m 15s")
export const formatDuration = (seconds: number, format: 'short' | 'long' = 'short'): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  
  const parts: string[] = []
  
  if (format === 'short') {
    if (hours > 0) parts.push(`${hours}h`)
    if (minutes > 0) parts.push(`${minutes}m`)
    if (remainingSeconds > 0 || parts.length === 0) parts.push(`${remainingSeconds}s`)
  } else {
    if (hours > 0) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`)
    if (minutes > 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`)
    if (remainingSeconds > 0 || parts.length === 0) {
      parts.push(`${remainingSeconds} second${remainingSeconds !== 1 ? 's' : ''}`)
    }
  }
  
  return parts.join(' ')
}

// Audio duration formatting (MM:SS or HH:MM:SS)
export const formatAudioDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }
  
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

// Number formatting
export const formatNumber = (
  num: number,
  options: Intl.NumberFormatOptions = {},
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, options).format(num)
}

export const formatCurrency = (
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

export const formatPercentage = (
  value: number,
  decimals: number = 0,
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100)
}

// Compact number formatting (e.g., 1.2K, 1.5M)
export const formatCompactNumber = (
  num: number,
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(num)
}

// File size formatting
export const formatFileSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = bytes
  let unitIndex = 0
  
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }
  
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`
}

// Text formatting
export const truncateText = (
  text: string,
  maxLength: number,
  suffix: string = '...'
): string => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - suffix.length) + suffix
}

export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export const capitalizeWords = (str: string): string => {
  return str.replace(/\b\w/g, char => char.toUpperCase())
}

export const camelCaseToTitle = (str: string): string => {
  return str
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, char => char.toUpperCase())
    .trim()
}

export const slugify = (str: string): string => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
}

// Content formatting for different types
export const formatContentPreview = (content: string, maxLength: number = 100): string => {
  // Remove extra whitespace and newlines
  const cleaned = content.replace(/\s+/g, ' ').trim()
  return truncateText(cleaned, maxLength)
}

export const formatScriptPreview = (script: string): string => {
  return formatContentPreview(script, 150)
}

export const formatIdeaPreview = (idea: string): string => {
  return formatContentPreview(idea, 80)
}

// Phone number formatting
export const formatPhoneNumber = (phoneNumber: string): string => {
  // Remove all non-digits
  const digits = phoneNumber.replace(/\D/g, '')
  
  // Format as (XXX) XXX-XXXX for US numbers
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  
  // Return original if not a valid US number
  return phoneNumber
}

// Analytics and stats formatting
export const formatStreakText = (streak: number): string => {
  if (streak === 0) return 'No streak'
  if (streak === 1) return '1 day streak'
  return `${streak} day streak`
}

export const formatGoalProgress = (current: number, target: number): string => {
  const percentage = Math.round((current / target) * 100)
  return `${current}/${target} (${percentage}%)`
}

export const formatActivityLevel = (level: number): string => {
  const levels = ['None', 'Low', 'Medium', 'High', 'Very High']
  return levels[Math.min(level, levels.length - 1)] || 'None'
}

// URL formatting
export const formatUrl = (url: string): string => {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`
  }
  return url
}

export const extractDomain = (url: string): string => {
  try {
    const domain = new URL(formatUrl(url)).hostname
    return domain.replace(/^www\./, '')
  } catch {
    return url
  }
}

// Search result formatting
export const highlightSearchTerm = (text: string, searchTerm: string): string => {
  if (!searchTerm) return text
  
  const regex = new RegExp(`(${searchTerm})`, 'gi')
  return text.replace(regex, '<mark>$1</mark>')
}

// Status formatting
export const formatStatus = (status: string): string => {
  return capitalizeWords(status.replace(/[-_]/g, ' '))
}

// Export commonly used formatters
export const commonFormatters = {
  date: formatDate,
  time: formatTime,
  dateTime: formatDateTime,
  relativeTime: formatRelativeTime,
  duration: formatDuration,
  audioDuration: formatAudioDuration,
  fileSize: formatFileSize,
  number: formatNumber,
  currency: formatCurrency,
  percentage: formatPercentage,
  truncate: truncateText,
  capitalize,
  phone: formatPhoneNumber,
  streak: formatStreakText,
}
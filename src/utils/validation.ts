// Validation utilities for forms and data
import { FieldError } from '@/types/global'

// Email validation
export const validateEmail = (email: string): FieldError | null => {
  if (!email) {
    return { message: 'Email is required', type: 'required' }
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { message: 'Please enter a valid email address', type: 'pattern' }
  }
  
  return null
}

// Password validation
export const validatePassword = (password: string): FieldError | null => {
  if (!password) {
    return { message: 'Password is required', type: 'required' }
  }
  
  if (password.length < 8) {
    return { message: 'Password must be at least 8 characters long', type: 'minLength' }
  }
  
  if (password.length > 128) {
    return { message: 'Password must be less than 128 characters', type: 'maxLength' }
  }
  
  // Check for at least one uppercase, one lowercase, one number
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumber = /\d/.test(password)
  
  if (!hasUppercase || !hasLowercase || !hasNumber) {
    return { 
      message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number', 
      type: 'pattern' 
    }
  }
  
  return null
}

// Display name validation
export const validateDisplayName = (displayName: string): FieldError | null => {
  if (!displayName?.trim()) {
    return { message: 'Display name is required', type: 'required' }
  }
  
  if (displayName.trim().length < 2) {
    return { message: 'Display name must be at least 2 characters long', type: 'minLength' }
  }
  
  if (displayName.trim().length > 50) {
    return { message: 'Display name must be less than 50 characters', type: 'maxLength' }
  }
  
  // Only allow letters, numbers, spaces, and common punctuation
  const validPattern = /^[a-zA-Z0-9\s\-_.]+$/
  if (!validPattern.test(displayName.trim())) {
    return { message: 'Display name can only contain letters, numbers, spaces, hyphens, underscores, and periods', type: 'pattern' }
  }
  
  return null
}

// Box title validation
export const validateBoxTitle = (title: string): FieldError | null => {
  if (!title?.trim()) {
    return { message: 'Title is required', type: 'required' }
  }
  
  if (title.trim().length < 1) {
    return { message: 'Title cannot be empty', type: 'minLength' }
  }
  
  if (title.trim().length > 100) {
    return { message: 'Title must be less than 100 characters', type: 'maxLength' }
  }
  
  return null
}

// Content validation (ideas, scripts, notes)
export const validateContent = (content: string, maxLength: number = 5000): FieldError | null => {
  if (!content?.trim()) {
    return { message: 'Content is required', type: 'required' }
  }
  
  if (content.trim().length > maxLength) {
    return { message: `Content must be less than ${maxLength} characters`, type: 'maxLength' }
  }
  
  return null
}

// URL validation
export const validateUrl = (url: string): FieldError | null => {
  if (!url) {
    return { message: 'URL is required', type: 'required' }
  }
  
  try {
    new URL(url)
    return null
  } catch {
    return { message: 'Please enter a valid URL', type: 'pattern' }
  }
}

// Phone number validation (US format)
export const validatePhoneNumber = (phone: string): FieldError | null => {
  if (!phone) {
    return { message: 'Phone number is required', type: 'required' }
  }
  
  // Remove all non-digits
  const digits = phone.replace(/\D/g, '')
  
  if (digits.length !== 10) {
    return { message: 'Phone number must be 10 digits', type: 'pattern' }
  }
  
  return null
}

// Generic required field validation
export const validateRequired = (value: any, fieldName: string): FieldError | null => {
  if (value === null || value === undefined || value === '' || (typeof value === 'string' && !value.trim())) {
    return { message: `${fieldName} is required`, type: 'required' }
  }
  return null
}

// Generic length validation
export const validateLength = (
  value: string, 
  fieldName: string, 
  minLength?: number, 
  maxLength?: number
): FieldError | null => {
  if (minLength && value.length < minLength) {
    return { message: `${fieldName} must be at least ${minLength} characters long`, type: 'minLength' }
  }
  
  if (maxLength && value.length > maxLength) {
    return { message: `${fieldName} must be less than ${maxLength} characters`, type: 'maxLength' }
  }
  
  return null
}

// Custom validation function type
export type CustomValidator<T = any> = (value: T) => FieldError | null

// Compose multiple validators
export const validateField = <T = any>(
  value: T, 
  validators: CustomValidator<T>[]
): FieldError | null => {
  for (const validator of validators) {
    const error = validator(value)
    if (error) {
      return error
    }
  }
  return null
}

// Validate entire form object
export const validateForm = <T extends Record<string, any>>(
  formData: T,
  validationRules: Record<keyof T, CustomValidator[]>
): Record<keyof T, FieldError | null> => {
  const errors = {} as Record<keyof T, FieldError | null>
  
  for (const field in validationRules) {
    const validators = validationRules[field]
    const value = formData[field]
    errors[field] = validateField(value, validators)
  }
  
  return errors
}

// Check if form has any errors
export const hasFormErrors = <T extends Record<string, any>>(
  errors: Record<keyof T, FieldError | null>
): boolean => {
  return Object.values(errors).some(error => error !== null)
}

// File validation
export const validateFile = (
  file: File,
  allowedTypes: string[] = [],
  maxSize?: number // in bytes
): FieldError | null => {
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return { 
      message: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`, 
      type: 'pattern' 
    }
  }
  
  if (maxSize && file.size > maxSize) {
    const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1)
    return { 
      message: `File size too large. Maximum size: ${maxSizeMB}MB`, 
      type: 'custom' 
    }
  }
  
  return null
}

// Audio file validation
export const validateAudioFile = (file: File): FieldError | null => {
  const allowedTypes = [
    'audio/mp3',
    'audio/mpeg',
    'audio/wav',
    'audio/aac',
    'audio/mp4',
    'audio/m4a'
  ]
  
  const maxSize = 100 * 1024 * 1024 // 100MB
  
  return validateFile(file, allowedTypes, maxSize)
}

// Image file validation
export const validateImageFile = (file: File): FieldError | null => {
  const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp'
  ]
  
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  return validateFile(file, allowedTypes, maxSize)
}

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove < and > characters
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim()
}

// Validation constants
export const VALIDATION_RULES = {
  EMAIL_MAX_LENGTH: 254,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  DISPLAY_NAME_MIN_LENGTH: 2,
  DISPLAY_NAME_MAX_LENGTH: 50,
  BOX_TITLE_MAX_LENGTH: 100,
  CONTENT_MAX_LENGTH: 5000,
  SCRIPT_MAX_LENGTH: 10000,
  NOTE_MAX_LENGTH: 2000,
  IDEA_MAX_LENGTH: 1000,
} as const
// Logging utilities for debugging and monitoring
import { Platform } from 'react-native'

// Log levels
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  FATAL = 4,
}

// Log entry interface
export interface LogEntry {
  level: LogLevel
  message: string
  data?: any
  timestamp: number
  context?: string
  userId?: string
  sessionId?: string
  platform: string
  version?: string
}

// Logger configuration
export interface LoggerConfig {
  level: LogLevel
  enableConsole: boolean
  enableRemoteLogging: boolean
  maxLocalLogs: number
  flushInterval: number
  includeSensitiveData: boolean
}

// Default configuration
const DEFAULT_CONFIG: LoggerConfig = {
  level: __DEV__ ? LogLevel.DEBUG : LogLevel.INFO,
  enableConsole: __DEV__,
  enableRemoteLogging: !__DEV__,
  maxLocalLogs: 1000,
  flushInterval: 30000, // 30 seconds
  includeSensitiveData: false,
}

// Log storage for offline scenarios
class LogStorage {
  private logs: LogEntry[] = []
  private maxLogs: number
  
  constructor(maxLogs: number = 1000) {
    this.maxLogs = maxLogs
  }
  
  addLog(entry: LogEntry) {
    this.logs.push(entry)
    
    // Remove old logs if we exceed the limit
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs)
    }
  }
  
  getLogs(level?: LogLevel): LogEntry[] {
    if (level !== undefined) {
      return this.logs.filter(log => log.level >= level)
    }
    return [...this.logs]
  }
  
  clearLogs() {
    this.logs = []
  }
  
  getLogsSince(timestamp: number): LogEntry[] {
    return this.logs.filter(log => log.timestamp >= timestamp)
  }
}

// Remote logging service interface
interface RemoteLogger {
  sendLogs(logs: LogEntry[]): Promise<void>
}

// Firebase Crashlytics remote logger
class FirebaseCrashlyticsLogger implements RemoteLogger {
  async sendLogs(logs: LogEntry[]): Promise<void> {
    try {
      const crashlytics = await import('@react-native-firebase/crashlytics')
      
      for (const log of logs) {
        if (log.level >= LogLevel.ERROR) {
          // Send errors and fatals to Crashlytics
          const error = new Error(log.message)
          error.name = `Logger_${LogLevel[log.level]}`
          
          if (log.data) {
            crashlytics.default().setAttribute('logData', JSON.stringify(log.data))
          }
          if (log.context) {
            crashlytics.default().setAttribute('context', log.context)
          }
          if (log.userId) {
            crashlytics.default().setUserId(log.userId)
          }
          
          await crashlytics.default().recordError(error)
        } else {
          // Send info and debug logs as custom logs
          await crashlytics.default().log(
            `[${LogLevel[log.level]}] ${log.context || 'App'}: ${log.message}`
          )
        }
      }
    } catch (error) {
      console.error('Failed to send logs to Firebase:', error)
    }
  }
}

// Console logger for development
class ConsoleLogger {
  private static getConsoleMethod(level: LogLevel) {
    switch (level) {
      case LogLevel.DEBUG:
        return console.debug
      case LogLevel.INFO:
        return console.info
      case LogLevel.WARN:
        return console.warn
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        return console.error
      default:
        return console.log
    }
  }
  
  private static getLogIcon(level: LogLevel): string {
    switch (level) {
      case LogLevel.DEBUG:
        return '🐛'
      case LogLevel.INFO:
        return 'ℹ️'
      case LogLevel.WARN:
        return '⚠️'
      case LogLevel.ERROR:
        return '❌'
      case LogLevel.FATAL:
        return '💀'
      default:
        return '📝'
    }
  }
  
  static log(entry: LogEntry) {
    const consoleMethod = this.getConsoleMethod(entry.level)
    const icon = this.getLogIcon(entry.level)
    const timestamp = new Date(entry.timestamp).toISOString().split('T')[1].split('.')[0]
    const context = entry.context ? `[${entry.context}]` : ''
    const levelName = LogLevel[entry.level]
    
    const prefix = `${icon} ${timestamp} ${levelName}${context}:`
    
    if (entry.data) {
      consoleMethod(prefix, entry.message, entry.data)
    } else {
      consoleMethod(prefix, entry.message)
    }
  }
}

// Main logger class
export class Logger {
  private config: LoggerConfig
  private storage: LogStorage
  private remoteLogger?: RemoteLogger
  private flushTimer?: NodeJS.Timeout
  private context?: string
  private userId?: string
  private sessionId?: string
  private version?: string
  
  constructor(config: Partial<LoggerConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config }
    this.storage = new LogStorage(this.config.maxLocalLogs)
    
    if (this.config.enableRemoteLogging) {
      this.remoteLogger = new FirebaseCrashlyticsLogger()
      this.startFlushTimer()
    }
  }
  
  setContext(context: string) {
    this.context = context
    return this
  }
  
  setUserId(userId: string) {
    this.userId = userId
    return this
  }
  
  setSessionId(sessionId: string) {
    this.sessionId = sessionId
    return this
  }
  
  setVersion(version: string) {
    this.version = version
    return this
  }
  
  private createLogEntry(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      level,
      message,
      data: this.sanitizeData(data),
      timestamp: Date.now(),
      context: this.context,
      userId: this.userId,
      sessionId: this.sessionId,
      platform: Platform.OS,
      version: this.version,
    }
  }
  
  private sanitizeData(data: any): any {
    if (!data) return data
    
    if (!this.config.includeSensitiveData) {
      // Remove sensitive information
      const sensitiveKeys = [
        'password', 'token', 'secret', 'key', 'auth', 'credential',
        'email', 'phone', 'ssn', 'credit', 'card', 'payment'
      ]
      
      if (typeof data === 'object') {
        const sanitized = { ...data }
        
        const sanitizeObject = (obj: any) => {
          for (const key in obj) {
            if (sensitiveKeys.some(sensitive => 
              key.toLowerCase().includes(sensitive.toLowerCase())
            )) {
              obj[key] = '[REDACTED]'
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              sanitizeObject(obj[key])
            }
          }
        }
        
        sanitizeObject(sanitized)
        return sanitized
      }
    }
    
    return data
  }
  
  private shouldLog(level: LogLevel): boolean {
    return level >= this.config.level
  }
  
  private log(level: LogLevel, message: string, data?: any) {
    if (!this.shouldLog(level)) return
    
    const entry = this.createLogEntry(level, message, data)
    
    // Store log locally
    this.storage.addLog(entry)
    
    // Log to console if enabled
    if (this.config.enableConsole) {
      ConsoleLogger.log(entry)
    }
  }
  
  debug(message: string, data?: any) {
    this.log(LogLevel.DEBUG, message, data)
  }
  
  info(message: string, data?: any) {
    this.log(LogLevel.INFO, message, data)
  }
  
  warn(message: string, data?: any) {
    this.log(LogLevel.WARN, message, data)
  }
  
  error(message: string, error?: Error | any) {
    let errorData = error
    
    if (error instanceof Error) {
      errorData = {
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: error.cause,
      }
    }
    
    this.log(LogLevel.ERROR, message, errorData)
  }
  
  fatal(message: string, error?: Error | any) {
    let errorData = error
    
    if (error instanceof Error) {
      errorData = {
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: error.cause,
      }
    }
    
    this.log(LogLevel.FATAL, message, errorData)
    
    // Immediately flush fatal errors
    if (this.remoteLogger) {
      const fatalLogs = this.storage.getLogs(LogLevel.FATAL).slice(-1)
      this.remoteLogger.sendLogs(fatalLogs).catch(console.error)
    }
  }
  
  // Performance logging
  time(label: string) {
    const startTime = Date.now()
    
    return {
      end: (data?: any) => {
        const duration = Date.now() - startTime
        this.info(`${label} completed`, { duration, ...data })
        return duration
      }
    }
  }
  
  // API logging
  apiCall(method: string, url: string, status?: number, duration?: number, error?: any) {
    const message = `API ${method} ${url}`
    const data = { method, url, status, duration, error }
    
    if (status && status >= 400) {
      this.error(message, data)
    } else {
      this.info(message, data)
    }
  }
  
  // User action logging
  userAction(action: string, data?: any) {
    this.info(`User action: ${action}`, data)
  }
  
  // Screen navigation logging
  screenView(screenName: string, params?: any) {
    this.info(`Screen view: ${screenName}`, params)
  }
  
  // Feature usage logging
  featureUsed(feature: string, data?: any) {
    this.info(`Feature used: ${feature}`, data)
  }
  
  // Get logs for debugging or sending to support
  getLogs(level?: LogLevel): LogEntry[] {
    return this.storage.getLogs(level)
  }
  
  // Export logs as string for debugging
  exportLogs(level?: LogLevel): string {
    const logs = this.getLogs(level)
    return logs.map(log => {
      const timestamp = new Date(log.timestamp).toISOString()
      const levelName = LogLevel[log.level].padEnd(5)
      const context = log.context ? `[${log.context}]` : ''
      const data = log.data ? ` | ${JSON.stringify(log.data)}` : ''
      return `${timestamp} ${levelName}${context}: ${log.message}${data}`
    }).join('\n')
  }
  
  // Clear logs
  clearLogs() {
    this.storage.clearLogs()
  }
  
  // Flush logs to remote service
  async flushLogs() {
    if (!this.remoteLogger) return
    
    const logs = this.storage.getLogs(LogLevel.INFO)
    if (logs.length === 0) return
    
    try {
      await this.remoteLogger.sendLogs(logs)
      this.storage.clearLogs()
    } catch (error) {
      console.error('Failed to flush logs:', error)
    }
  }
  
  private startFlushTimer() {
    this.flushTimer = setInterval(() => {
      this.flushLogs()
    }, this.config.flushInterval)
  }
  
  // Clean up resources
  destroy() {
    if (this.flushTimer) {
      clearInterval(this.flushTimer)
    }
    this.flushLogs() // Final flush
  }
}

// Create default logger instances
export const logger = new Logger()

// Context-specific loggers
export const createLogger = (context: string, config?: Partial<LoggerConfig>) => {
  return new Logger(config).setContext(context)
}

// Predefined loggers for common contexts
export const loggers = {
  auth: createLogger('Auth'),
  api: createLogger('API'),
  storage: createLogger('Storage'),
  audio: createLogger('Audio'),
  ai: createLogger('AI'),
  navigation: createLogger('Navigation'),
  analytics: createLogger('Analytics'),
  notifications: createLogger('Notifications'),
  sync: createLogger('Sync'),
  performance: createLogger('Performance'),
}

// Error boundary logging helper
export const logErrorBoundary = (error: Error, errorInfo: any) => {
  logger.fatal('React Error Boundary caught an error', {
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
    },
    errorInfo,
  })
}

// Promise rejection logging
export const setupUnhandledRejectionLogging = () => {
  const originalHandler = console.error
  
  // Override global promise rejection handler
  if (typeof global !== 'undefined') {
    global.addEventListener?.('unhandledrejection', (event) => {
      logger.error('Unhandled Promise Rejection', {
        reason: event.reason,
        stack: event.reason?.stack,
      })
    })
  }
}

// Development helpers
export const devLogger = {
  logProps: (componentName: string, props: any) => {
    if (__DEV__) {
      logger.debug(`${componentName} props`, props)
    }
  },
  
  logState: (componentName: string, state: any) => {
    if (__DEV__) {
      logger.debug(`${componentName} state`, state)
    }
  },
  
  logRender: (componentName: string) => {
    if (__DEV__) {
      logger.debug(`${componentName} rendered`)
    }
  },
}

export default logger
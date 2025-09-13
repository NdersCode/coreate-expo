import { useState, useEffect, useCallback } from 'react'
import { useColorScheme } from 'react-native'

type ThemeMode = 'light' | 'dark' | 'auto'
type ColorScheme = 'light' | 'dark'

interface ThemeState {
  mode: ThemeMode
  colorScheme: ColorScheme
  isSystemTheme: boolean
}

export function useTheme() {
  const systemColorScheme = useColorScheme()
  
  const [themeState, setThemeState] = useState<ThemeState>({
    mode: 'auto',
    colorScheme: systemColorScheme || 'light',
    isSystemTheme: true,
  })

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeState(prev => {
      const isSystemTheme = mode === 'auto'
      const colorScheme = isSystemTheme 
        ? systemColorScheme || 'light'
        : mode === 'dark' ? 'dark' : 'light'

      return {
        mode,
        colorScheme: colorScheme as ColorScheme,
        isSystemTheme,
      }
    })
    
    // Persist theme preference
    // This would typically save to AsyncStorage or MMKV
    console.log('Theme mode changed to:', mode)
  }, [systemColorScheme])

  const toggleTheme = useCallback(() => {
    if (themeState.mode === 'auto') {
      setThemeMode('light')
    } else if (themeState.mode === 'light') {
      setThemeMode('dark')
    } else {
      setThemeMode('auto')
    }
  }, [themeState.mode, setThemeMode])

  const getThemeColors = useCallback(() => {
    const isDark = themeState.colorScheme === 'dark'
    
    return {
      background: isDark ? '#000000' : '#FFFFFF',
      foreground: isDark ? '#FFFFFF' : '#000000',
      primary: '#6B46C1',
      secondary: isDark ? '#4B5563' : '#9CA3AF',
      muted: isDark ? '#1F2937' : '#F3F4F6',
      border: isDark ? '#374151' : '#E5E7EB',
      card: isDark ? '#111827' : '#FFFFFF',
      notification: '#EF4444',
      success: '#10B981',
      warning: '#F59E0B',
    }
  }, [themeState.colorScheme])

  const isDarkMode = themeState.colorScheme === 'dark'
  const isLightMode = themeState.colorScheme === 'light'

  // Update color scheme when system theme changes
  useEffect(() => {
    if (themeState.isSystemTheme && systemColorScheme) {
      setThemeState(prev => ({
        ...prev,
        colorScheme: systemColorScheme as ColorScheme,
      }))
    }
  }, [systemColorScheme, themeState.isSystemTheme])

  // Load saved theme preference on mount
  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        // This would typically load from AsyncStorage or MMKV
        // const savedMode = await storage.getItem('theme_mode')
        // if (savedMode) setThemeMode(savedMode as ThemeMode)
      } catch (error) {
        console.error('Failed to load theme preference:', error)
      }
    }
    
    loadThemePreference()
  }, [])

  return {
    ...themeState,
    isDarkMode,
    isLightMode,
    setThemeMode,
    toggleTheme,
    getThemeColors,
  }
}
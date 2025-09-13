import { createTamagui, createFont } from '@tamagui/core'
import { config } from '@tamagui/config/v3'
import { tokens } from './tokens'
import { colors } from './colors'

// Create custom fonts
const headingFont = createFont({
  family: 'SF Pro Display',
  size: {
    1: 12,
    2: 14,
    3: 16,
    4: 18,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 48,
    12: 56,
    13: 64,
    14: 72,
    15: 80,
    16: 96,
  },
  lineHeight: {
    1: 16,
    2: 18,
    3: 20,
    4: 22,
    5: 24,
    6: 28,
    7: 32,
    8: 36,
    9: 40,
    10: 44,
    11: 52,
    12: 60,
    13: 68,
    14: 76,
    15: 84,
    16: 100,
  },
  weight: {
    1: '300',
    2: '400',
    3: '500',
    4: '600',
    5: '700',
    6: '800',
    7: '900',
  },
  letterSpacing: {
    1: 0,
    2: -0.25,
    3: -0.5,
    4: -0.75,
    5: -1,
    6: -1.25,
    7: -1.5,
    8: -1.75,
    9: -2,
    10: -2.25,
  },
})

const bodyFont = createFont({
  family: 'SF Pro Text',
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 14,
    5: 15,
    6: 16,
    7: 18,
    8: 20,
    9: 22,
    10: 24,
    11: 28,
    12: 32,
    13: 36,
    14: 40,
    15: 48,
    16: 56,
  },
  lineHeight: {
    1: 14,
    2: 15,
    3: 16,
    4: 17,
    5: 18,
    6: 19,
    7: 21,
    8: 24,
    9: 26,
    10: 28,
    11: 32,
    12: 36,
    13: 40,
    14: 44,
    15: 52,
    16: 60,
  },
  weight: {
    1: '300',
    2: '400',
    3: '500',
    4: '600',
    5: '700',
  },
  letterSpacing: {
    1: 0,
    2: -0.1,
    3: -0.2,
    4: -0.3,
    5: -0.4,
    6: -0.5,
  },
})

const monoFont = createFont({
  family: 'SF Mono',
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 14,
    5: 15,
    6: 16,
    7: 18,
    8: 20,
    9: 22,
    10: 24,
    11: 28,
    12: 32,
  },
  lineHeight: {
    1: 14,
    2: 15,
    3: 16,
    4: 17,
    5: 18,
    6: 19,
    7: 21,
    8: 24,
    9: 26,
    10: 28,
    11: 32,
    12: 36,
  },
  weight: {
    1: '400',
    2: '500',
    3: '600',
  },
})

// Create the theme configuration
const appConfig = createTamagui({
  ...config,
  tokens,
  themes: {
    light: {
      // Brand colors
      primary: colors.purple[600],
      primaryLight: colors.purple[400],
      primaryDark: colors.purple[800],
      
      // Semantic colors
      success: colors.green[500],
      warning: colors.amber[500],
      error: colors.red[500],
      info: colors.blue[500],
      
      // Surface colors
      background: colors.gray[50],
      backgroundSecondary: colors.gray[100],
      surface: colors.white,
      surfaceSecondary: colors.gray[50],
      surfaceElevated: colors.white,
      overlay: 'rgba(0, 0, 0, 0.5)',
      
      // Border colors
      borderDefault: colors.gray[200],
      borderLight: colors.gray[100],
      borderStrong: colors.gray[300],
      
      // Text colors
      textPrimary: colors.gray[900],
      textSecondary: colors.gray[600],
      textTertiary: colors.gray[400],
      textInverse: colors.white,
      textPlaceholder: colors.gray[400],
      
      // Interactive colors
      interactive: colors.purple[600],
      interactiveHover: colors.purple[700],
      interactiveActive: colors.purple[800],
      interactiveDisabled: colors.gray[300],
      
      // Status colors for content types
      statusIdea: colors.blue[500],
      statusScripted: colors.orange[500],
      statusRecorded: colors.green[500],
      statusCompleted: colors.purple[600],
      
      // Shadow colors
      shadowColor: 'rgba(0, 0, 0, 0.1)',
      shadowColorStrong: 'rgba(0, 0, 0, 0.2)',
    },
    dark: {
      // Brand colors
      primary: colors.purple[400],
      primaryLight: colors.purple[300],
      primaryDark: colors.purple[600],
      
      // Semantic colors
      success: colors.green[400],
      warning: colors.amber[400],
      error: colors.red[400],
      info: colors.blue[400],
      
      // Surface colors
      background: colors.gray[900],
      backgroundSecondary: colors.gray[800],
      surface: colors.gray[800],
      surfaceSecondary: colors.gray[700],
      surfaceElevated: colors.gray[750],
      overlay: 'rgba(0, 0, 0, 0.7)',
      
      // Border colors
      borderDefault: colors.gray[700],
      borderLight: colors.gray[600],
      borderStrong: colors.gray[500],
      
      // Text colors
      textPrimary: colors.gray[50],
      textSecondary: colors.gray[300],
      textTertiary: colors.gray[500],
      textInverse: colors.gray[900],
      textPlaceholder: colors.gray[500],
      
      // Interactive colors
      interactive: colors.purple[400],
      interactiveHover: colors.purple[300],
      interactiveActive: colors.purple[200],
      interactiveDisabled: colors.gray[600],
      
      // Status colors for content types
      statusIdea: colors.blue[400],
      statusScripted: colors.orange[400],
      statusRecorded: colors.green[400],
      statusCompleted: colors.purple[400],
      
      // Shadow colors
      shadowColor: 'rgba(0, 0, 0, 0.3)',
      shadowColorStrong: 'rgba(0, 0, 0, 0.5)',
    },
  },
  fonts: {
    heading: headingFont,
    body: bodyFont,
    mono: monoFont,
  },
  // Media queries for responsive design
  media: {
    xs: { maxWidth: 660 },
    sm: { maxWidth: 800 },
    md: { maxWidth: 1020 },
    lg: { maxWidth: 1280 },
    xl: { maxWidth: 1420 },
    xxl: { maxWidth: 1600 },
    gtXs: { minWidth: 660 + 1 },
    gtSm: { minWidth: 800 + 1 },
    gtMd: { minWidth: 1020 + 1 },
    gtLg: { minWidth: 1280 + 1 },
    short: { maxHeight: 820 },
    tall: { minHeight: 820 },
    hoverNone: { hover: 'none' },
    pointerCoarse: { pointer: 'coarse' },
  },
  // Animation configurations
  animations: {
    ...config.animations,
    quick: {
      type: 'spring',
      damping: 20,
      mass: 1.2,
      stiffness: 250,
    },
    smooth: {
      type: 'spring',
      damping: 20,
      mass: 0.9,
      stiffness: 100,
    },
    bouncy: {
      type: 'spring',
      damping: 9,
      mass: 0.9,
      stiffness: 150,
    },
    slow: {
      type: 'spring',
      damping: 20,
      mass: 1.2,
      stiffness: 60,
    },
  },
  // Component-specific settings
  settings: {
    allowedStyleValues: 'somewhat-strict-web',
    autocompleteSpecificTokens: 'except-special',
  },
})

export type AppConfig = typeof appConfig
export default appConfig

// Theme hook for accessing current theme
export const useCurrentTheme = () => {
  // This would integrate with your theme state management
  return 'light' // or 'dark' based on user preference
}

// Helper function to get theme-specific values
export const getThemeValue = (lightValue: any, darkValue: any) => {
  const theme = useCurrentTheme()
  return theme === 'dark' ? darkValue : lightValue
}
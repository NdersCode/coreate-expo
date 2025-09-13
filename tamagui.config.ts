import { createTamagui } from '@tamagui/core'
import { config as configBase } from '@tamagui/config/v3'
import { createInterFont } from '@tamagui/font-inter'

const headingFont = createInterFont()
const bodyFont = createInterFont()

const config = createTamagui({
  ...configBase,
  fonts: {
    heading: headingFont,
    body: bodyFont,
  },
  themes: {
    ...configBase.themes,
    // Add custom purple theme
    light: {
      ...configBase.themes.light,
      primary: '#8B5CF6',
      primaryLight: '#A78BFA', 
      primaryDark: '#7C3AED',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      surfaceElevated: '#F1F5F9',
      surfaceSecondary: '#E2E8F0',
      textPrimary: '#1E293B',
      textSecondary: '#64748B',
      textTertiary: '#94A3B8',
      textAccent: '#8B5CF6',
      textInverse: '#FFFFFF',
      border: '#E2E8F0',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      overlay: 'rgba(0, 0, 0, 0.5)',
    },
  },
})

export default config

export type Conf = typeof config

declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends Conf {}
}
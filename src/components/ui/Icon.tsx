import React from 'react'
import { Platform } from 'react-native'
import { styled } from '@tamagui/core'
import { SymbolView } from 'expo-symbols'
import VectorIcon from 'react-native-vector-icons/Ionicons'
import { tokens } from '../design-system/tokens'

// SF Symbols for iOS, Vector Icons for Android
const sizeMap = {
  xs: tokens.typography.fontSize.xs,
  sm: tokens.typography.fontSize.sm,
  md: tokens.typography.fontSize.base,
  lg: tokens.typography.fontSize.lg,
  xl: tokens.typography.fontSize.xl,
  '2xl': tokens.typography.fontSize['2xl'],
  '3xl': tokens.typography.fontSize['3xl'],
} as const

const colorMap = {
  primary: tokens.colors.primary[500],
  secondary: tokens.colors.neutral[600],
  tertiary: tokens.colors.neutral[400],
  accent: tokens.colors.primary[500],
  inverse: tokens.colors.neutral[0],
  success: tokens.colors.success[500],
  warning: tokens.colors.warning[500],
  error: tokens.colors.error[500],
} as const

interface IconProps {
  name: string
  size?: keyof typeof sizeMap
  color?: keyof typeof colorMap
  weight?: 'regular' | 'medium' | 'semibold' | 'bold'
  fallbackName?: string // For Android vector icons
}

export const AppIcon = ({ 
  name, 
  size = 'md', 
  color = 'primary', 
  weight = 'regular',
  fallbackName 
}: IconProps) => {
  const iconSize = sizeMap[size]
  const iconColor = colorMap[color]
  
  if (Platform.OS === 'ios') {
    return (
      <SymbolView
        name={name}
        size={iconSize}
        tintColor={iconColor}
        weight={weight}
        type="hierarchical"
      />
    )
  }
  
  // Fallback to Vector Icons on Android
  return (
    <VectorIcon
      name={fallbackName || name}
      size={iconSize}
      color={iconColor}
    />
  )
}

// Common app icons with SF Symbol names and Vector Icon fallbacks
export const CommonIcons = {
  // Navigation
  home: { ios: 'house', android: 'home-outline' },
  homeActive: { ios: 'house.fill', android: 'home' },
  boxes: { ios: 'cube', android: 'cube-outline' }, 
  boxesActive: { ios: 'cube.fill', android: 'cube' },
  progress: { ios: 'chart.bar', android: 'stats-chart-outline' },
  progressActive: { ios: 'chart.bar.fill', android: 'stats-chart' },
  profile: { ios: 'person.circle', android: 'person-outline' },
  profileActive: { ios: 'person.circle.fill', android: 'person' },
  
  // Actions
  add: { ios: 'plus', android: 'add' },
  close: { ios: 'xmark', android: 'close' },
  back: { ios: 'chevron.left', android: 'arrow-back' },
  forward: { ios: 'chevron.right', android: 'arrow-forward' },
  edit: { ios: 'pencil', android: 'create-outline' },
  delete: { ios: 'trash', android: 'trash-outline' },
  save: { ios: 'checkmark', android: 'checkmark' },
  cancel: { ios: 'xmark', android: 'close' },
  
  // Content types
  idea: { ios: 'lightbulb', android: 'bulb-outline' },
  script: { ios: 'doc.text', android: 'document-text-outline' },
  audio: { ios: 'mic', android: 'mic-outline' },
  video: { ios: 'video', android: 'videocam-outline' },
  notes: { ios: 'note.text', android: 'clipboard-outline' },
  
  // UI elements
  search: { ios: 'magnifyingglass', android: 'search' },
  filter: { ios: 'line.3.horizontal.decrease', android: 'filter' },
  settings: { ios: 'gear', android: 'settings-outline' },
  share: { ios: 'square.and.arrow.up', android: 'share-outline' },
  copy: { ios: 'doc.on.doc', android: 'copy-outline' },
  play: { ios: 'play.fill', android: 'play' },
  pause: { ios: 'pause.fill', android: 'pause' },
  stop: { ios: 'stop.fill', android: 'stop' },
  record: { ios: 'record.circle', android: 'radio-button-on' },
  
  // Status
  check: { ios: 'checkmark.circle.fill', android: 'checkmark-circle' },
  error: { ios: 'exclamationmark.circle.fill', android: 'alert-circle' },
  warning: { ios: 'exclamationmark.triangle.fill', android: 'warning' },
  info: { ios: 'info.circle.fill', android: 'information-circle' },
  
  // Social
  google: { ios: 'globe', android: 'logo-google' },
  apple: { ios: 'applelogo', android: 'logo-apple' },
} as const

export type CommonIconName = keyof typeof CommonIcons

// Convenience component for common icons
export const CommonIcon = ({ 
  name, 
  size = 'md', 
  color = 'primary', 
  weight = 'regular' 
}: {
  name: CommonIconName
  size?: keyof typeof sizeMap
  color?: keyof typeof colorMap
  weight?: 'regular' | 'medium' | 'semibold' | 'bold'
}) => {
  const iconDef = CommonIcons[name]
  
  return (
    <AppIcon
      name={iconDef.ios}
      fallbackName={iconDef.android}
      size={size}
      color={color}
      weight={weight}
    />
  )
}
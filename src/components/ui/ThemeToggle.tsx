import React from 'react'
import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'
import { Text } from './Text'

// Theme toggle for Light/Dark/System as per theme_system.md
const ToggleContainer = styled(XStack, {
  backgroundColor: '$surface',
  borderRadius: '$3',
  padding: '$1',
  alignItems: 'center',
})

const ToggleOption = styled(XStack, {
  paddingHorizontal: '$3',
  paddingVertical: '$2',
  borderRadius: '$2',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flex: 1,
  
  variants: {
    active: {
      true: {
        backgroundColor: '$primary',
      },
      false: {
        backgroundColor: 'transparent',
        hoverStyle: {
          backgroundColor: '$surfaceSecondary',
        },
      },
    },
  } as const,
  
  pressStyle: {
    scale: 0.98,
  },
})

interface ThemeToggleProps {
  themeMode: 'light' | 'dark' | 'system'
  onThemeChange: (theme: 'light' | 'dark' | 'system') => void
}

const themeOptions = [
  { value: 'light' as const, label: 'Light', icon: '☀️' },
  { value: 'dark' as const, label: 'Dark', icon: '🌙' },
  { value: 'system' as const, label: 'System', icon: '📱' },
]

export const ThemeToggle = ({ themeMode, onThemeChange }: ThemeToggleProps) => {
  return (
    <ToggleContainer>
      {themeOptions.map((option) => {
        const isActive = option.value === themeMode
        
        return (
          <ToggleOption
            key={option.value}
            active={isActive}
            onPress={() => onThemeChange(option.value)}
          >
            <Text size="xs" marginRight="$1">
              {option.icon}
            </Text>
            <Text 
              size="sm" 
              weight="medium"
              color={isActive ? 'inverse' : 'secondary'}
            >
              {option.label}
            </Text>
          </ToggleOption>
        )
      })}
    </ToggleContainer>
  )
}
import React from 'react'
import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'
import { Button } from './Button'
import { Text } from './Text'

// Social login buttons for Google/Apple as per theme_system.md
const SocialButtonBase = styled(Button, {
  paddingHorizontal: '$4',
  paddingVertical: '$3',
  borderRadius: '$3',
  
  variants: {
    provider: {
      google: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '$borderDefault',
        color: '$textPrimary',
        hoverStyle: {
          backgroundColor: '$surface',
        },
      },
      apple: {
        backgroundColor: '#000000',
        color: '#FFFFFF',
        hoverStyle: {
          backgroundColor: '#333333',
        },
      },
    },
  } as const,
})

interface SocialLoginButtonProps {
  provider: 'google' | 'apple'
  onPress: () => void
  loading?: boolean
}

const providerConfig = {
  google: {
    icon: '🇬',
    label: 'Continue with Google',
    logo: 'G', // In real implementation, use Google logo
  },
  apple: {
    icon: '🍎',
    label: 'Continue with Apple',
    logo: '', // Apple logo symbol
  },
}

export const SocialLoginButton = ({ 
  provider, 
  onPress, 
  loading = false 
}: SocialLoginButtonProps) => {
  const config = providerConfig[provider]
  
  return (
    <SocialButtonBase
      provider={provider}
      onPress={onPress}
      disabled={loading}
      fullWidth
    >
      <XStack alignItems="center" justifyContent="center" gap="$2">
        <Text size="md">{config.icon}</Text>
        <Text 
          size="md" 
          weight="medium"
          color={provider === 'google' ? 'primary' : 'inverse'}
        >
          {loading ? 'Signing in...' : config.label}
        </Text>
      </XStack>
    </SocialButtonBase>
  )
}
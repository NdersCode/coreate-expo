import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

export default function Login() {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Welcome Back
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Sign in to continue your content creation journey
      </Text>
    </YStack>
  )
}
import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const RegisterScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Create Account
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Join thousands of content creators
      </Text>
    </YStack>
  )
}

export default RegisterScreen
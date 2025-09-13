import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const ForgotPasswordScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Reset Password
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Enter your email to receive reset instructions
      </Text>
    </YStack>
  )
}

export default ForgotPasswordScreen
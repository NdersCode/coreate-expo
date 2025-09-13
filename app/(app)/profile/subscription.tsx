import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const SubscriptionScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Subscription
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Manage your premium subscription
      </Text>
    </YStack>
  )
}

export default SubscriptionScreen
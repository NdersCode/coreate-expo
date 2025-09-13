import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const HomeScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Home Screen
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Main dashboard with recent activity and quick actions
      </Text>
    </YStack>
  )
}

export default HomeScreen
import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const SettingsScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Settings
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Customize your app experience
      </Text>
    </YStack>
  )
}

export default SettingsScreen
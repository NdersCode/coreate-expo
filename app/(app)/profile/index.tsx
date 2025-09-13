import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const ProfileHomeScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Profile
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Manage your account and preferences
      </Text>
    </YStack>
  )
}

export default ProfileHomeScreen
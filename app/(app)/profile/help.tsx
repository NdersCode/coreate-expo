import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const HelpScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        Help & Support
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Get help and find answers
      </Text>
    </YStack>
  )
}

export default HelpScreen
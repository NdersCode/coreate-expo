import React from 'react'
import { YStack } from '@tamagui/stacks'
import { Text } from '../../components/ui'

const AboutScreen = () => {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text size="xl" weight="bold" color="primary">
        About Coreate
      </Text>
      <Text size="md" color="secondary" textAlign="center" marginTop="$2">
        Learn more about our app
      </Text>
    </YStack>
  )
}

export default AboutScreen
import React from 'react'
import { YStack, Text } from '@tamagui/stacks'

export default function BoxesScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold">Boxes</Text>
      <Text>Your content boxes will be displayed here</Text>
    </YStack>
  )
}
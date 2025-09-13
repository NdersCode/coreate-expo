import { XStack, YStack } from '@tamagui/core'
import { Button } from '../../ui/Button'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'

interface QuickActionsProps {
  onCreateBox: () => void
  onRecordAudio: () => void
  onViewIdeas: () => void
}

export function QuickActions({ onCreateBox, onRecordAudio, onViewIdeas }: QuickActionsProps) {
  return (
    <Card padding="$4">
      <YStack gap="$3">
        <Text fontSize="$5" fontWeight="bold">
          Quick Actions
        </Text>
        
        <XStack gap="$3" flexWrap="wrap">
          <Button flex={1} onPress={onCreateBox}>
            New Box
          </Button>
          <Button flex={1} onPress={onRecordAudio}>
            Record
          </Button>
          <Button flex={1} onPress={onViewIdeas}>
            Ideas
          </Button>
        </XStack>
      </YStack>
    </Card>
  )
}
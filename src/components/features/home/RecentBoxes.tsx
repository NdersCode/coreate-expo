import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'

interface Box {
  id: string
  title: string
  updatedAt: Date
}

interface RecentBoxesProps {
  boxes: Box[]
  onBoxPress: (boxId: string) => void
  onViewAll: () => void
}

export function RecentBoxes({ boxes, onBoxPress, onViewAll }: RecentBoxesProps) {
  return (
    <Card padding="$4">
      <YStack gap="$3">
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$5" fontWeight="bold">
            Recent Boxes
          </Text>
          <Button size="sm" onPress={onViewAll}>
            View All
          </Button>
        </XStack>
        
        <YStack gap="$2">
          {boxes.slice(0, 3).map((box) => (
            <XStack
              key={box.id}
              justifyContent="space-between"
              alignItems="center"
              padding="$3"
              backgroundColor="$gray2"
              borderRadius="$3"
              pressStyle={{ backgroundColor: '$gray3' }}
              onPress={() => onBoxPress(box.id)}
            >
              <Text fontWeight="500">{box.title}</Text>
              <Text fontSize="$2" color="$gray11">
                {box.updatedAt.toLocaleDateString()}
              </Text>
            </XStack>
          ))}
          
          {boxes.length === 0 && (
            <Text color="$gray11" textAlign="center" padding="$4">
              No boxes yet. Create your first one!
            </Text>
          )}
        </YStack>
      </YStack>
    </Card>
  )
}
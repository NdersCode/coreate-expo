import { YStack, XStack } from '@tamagui/core'
import { Card } from '../../ui/Card'
import { Text } from '../../ui/Text'
import { Button } from '../../ui/Button'

interface TodayTargetCardProps {
  target: number
  completed: number
  onStartWorking: () => void
}

export function TodayTargetCard({ target, completed, onStartWorking }: TodayTargetCardProps) {
  const progress = target > 0 ? (completed / target) * 100 : 0
  
  return (
    <Card padding="$4">
      <YStack gap="$3">
        <Text fontSize="$5" fontWeight="bold">
          Today's Target
        </Text>
        
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$3" color="$gray11">
            {completed} / {target} completed
          </Text>
          <Text fontSize="$3" color="$gray11">
            {Math.round(progress)}%
          </Text>
        </XStack>
        
        <YStack height={8} backgroundColor="$gray4" borderRadius="$4" overflow="hidden">
          <YStack 
            height="100%" 
            width={`${progress}%`}
            backgroundColor="$blue10"
          />
        </YStack>
        
        <Button onPress={onStartWorking}>
          Start Working
        </Button>
      </YStack>
    </Card>
  )
}
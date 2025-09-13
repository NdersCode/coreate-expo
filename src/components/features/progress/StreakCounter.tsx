import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'

interface StreakCounterProps {
  currentStreak: number
  longestStreak: number
  lastActive: Date | null
}

export function StreakCounter({ currentStreak, longestStreak, lastActive }: StreakCounterProps) {
  const getStreakStatus = () => {
    if (!lastActive) return 'Start your first streak!'
    
    const today = new Date()
    const diffTime = Math.abs(today.getTime() - lastActive.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays <= 1) {
      return 'Keep it going! 🔥'
    } else if (diffDays === 2) {
      return 'Don\'t break your streak!'
    } else {
      return 'Time to restart your streak'
    }
  }

  const getStreakEmoji = () => {
    if (currentStreak >= 30) return '🏆'
    if (currentStreak >= 14) return '🔥'
    if (currentStreak >= 7) return '⚡'
    if (currentStreak >= 3) return '💫'
    return '✨'
  }

  return (
    <Card padding="$4">
      <YStack gap="$3" alignItems="center">
        <Text fontSize="$6">
          {getStreakEmoji()}
        </Text>
        
        <YStack alignItems="center" gap="$2">
          <Text fontSize="$8" fontWeight="bold" color="$orange10">
            {currentStreak}
          </Text>
          <Text fontSize="$3" color="$gray11">
            Current Streak
          </Text>
        </YStack>
        
        <XStack gap="$6">
          <YStack alignItems="center">
            <Text fontSize="$5" fontWeight="bold">
              {longestStreak}
            </Text>
            <Text fontSize="$2" color="$gray11">
              Best Streak
            </Text>
          </YStack>
        </XStack>
        
        <Text fontSize="$3" color="$gray11" textAlign="center">
          {getStreakStatus()}
        </Text>
      </YStack>
    </Card>
  )
}
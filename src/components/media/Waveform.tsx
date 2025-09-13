import { YStack, XStack } from '@tamagui/core'
import { Text } from '../ui/Text'

interface WaveformProps {
  data: number[]
  isPlaying?: boolean
  currentTime?: number
  duration?: number
}

export function Waveform({ data = [], isPlaying = false, currentTime = 0, duration = 100 }: WaveformProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <YStack gap="$2">
      <XStack height={60} alignItems="flex-end" gap="$1">
        {Array.from({ length: 50 }).map((_, index) => {
          const height = data[index] || Math.random() * 40 + 10
          const isActive = (index / 50) * 100 <= progress
          
          return (
            <YStack
              key={index}
              height={height}
              width={2}
              backgroundColor={isActive ? '$blue10' : '$gray8'}
              borderRadius="$1"
            />
          )
        })}
      </XStack>
      
      {isPlaying && (
        <Text fontSize="$3" color="$gray11" textAlign="center">
          Playing... {Math.round(progress)}%
        </Text>
      )}
    </YStack>
  )
}
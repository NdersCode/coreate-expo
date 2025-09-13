import { XStack } from '@tamagui/core'
import { Button } from '../ui/Button'
import { Text } from '../ui/Text'

interface AudioPlayerProps {
  source: string
  isPlaying?: boolean
  onPlay: () => void
  onPause: () => void
}

export function AudioPlayer({ source, isPlaying = false, onPlay, onPause }: AudioPlayerProps) {
  return (
    <XStack gap="$3" alignItems="center" padding="$3" backgroundColor="$background" borderRadius="$4">
      <Button 
        size="sm" 
        onPress={isPlaying ? onPause : onPlay}
      >
        {isPlaying ? 'Pause' : 'Play'}
      </Button>
      <Text flex={1}>Audio Track</Text>
    </XStack>
  )
}
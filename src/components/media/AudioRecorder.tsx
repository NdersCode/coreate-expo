import { YStack, XStack } from '@tamagui/core'
import { Button } from '../ui/Button'
import { Text } from '../ui/Text'

interface AudioRecorderProps {
  isRecording?: boolean
  onStartRecording: () => void
  onStopRecording: () => void
  duration?: number
}

export function AudioRecorder({ 
  isRecording = false, 
  onStartRecording, 
  onStopRecording,
  duration = 0 
}: AudioRecorderProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <YStack gap="$4" padding="$4" alignItems="center">
      <Text fontSize="$8" fontWeight="bold">
        {formatTime(duration)}
      </Text>
      
      <XStack gap="$3">
        <Button 
          onPress={isRecording ? onStopRecording : onStartRecording}
          backgroundColor={isRecording ? '$red10' : '$blue10'}
        >
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </Button>
      </XStack>
    </YStack>
  )
}
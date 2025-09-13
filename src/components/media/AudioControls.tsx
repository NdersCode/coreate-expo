import React from 'react'
import { styled } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Button } from './Button'
import { Text } from './Text'

// Audio recording and playback controls as per docs
const AudioContainer = styled(YStack, {
  backgroundColor: '$surface',
  borderRadius: '$3',
  padding: '$3',
  gap: '$2',
})

const WaveformContainer = styled(XStack, {
  height: 60,
  backgroundColor: '$background',
  borderRadius: '$2',
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: '$3',
})

const ControlsRow = styled(XStack, {
  alignItems: 'center',
  justifyContent: 'space-between',
})

const TimeDisplay = styled(Text, {
  fontFamily: 'monospace',
  color: '$textSecondary',
  fontSize: '$2',
})

interface AudioControlsProps {
  isRecording?: boolean
  isPlaying?: boolean
  duration?: string
  currentTime?: string
  onRecord?: () => void
  onStop?: () => void
  onPlay?: () => void
  onPause?: () => void
  showWaveform?: boolean
  maxDuration?: string // "15:00" for 15 minutes as per docs
}

export const AudioControls = ({
  isRecording = false,
  isPlaying = false,
  duration = "00:00",
  currentTime = "00:00",
  onRecord,
  onStop,
  onPlay,
  onPause,
  showWaveform = true,
  maxDuration = "15:00"
}: AudioControlsProps) => {
  return (
    <AudioContainer>
      {/* Waveform visualization area */}
      {showWaveform && (
        <WaveformContainer>
          {isRecording ? (
            <Text size="sm" color="error" weight="medium">
              ● Recording... {currentTime} / {maxDuration}
            </Text>
          ) : (
            <Text size="sm" color="secondary">
              {duration ? `Audio clip (${duration})` : 'Tap record to start'}
            </Text>
          )}
        </WaveformContainer>
      )}
      
      {/* Control buttons */}
      <ControlsRow>
        <XStack gap="$2" alignItems="center">
          {!isRecording && !isPlaying && (
            <Button size="sm" variant="primary" onPress={onRecord}>
              🎤 Record
            </Button>
          )}
          
          {isRecording && (
            <Button size="sm" variant="danger" onPress={onStop}>
              ⏹ Stop
            </Button>
          )}
          
          {!isRecording && duration !== "00:00" && (
            <>
              <Button 
                size="sm" 
                variant="secondary" 
                onPress={isPlaying ? onPause : onPlay}
              >
                {isPlaying ? '⏸ Pause' : '▶️ Play'}
              </Button>
            </>
          )}
        </XStack>
        
        <TimeDisplay>
          {isRecording || isPlaying ? currentTime : duration}
        </TimeDisplay>
      </ControlsRow>
      
      {/* Max duration notice */}
      <Text size="xs" color="tertiary" textAlign="center">
        Max {maxDuration} per clip • Recordings saved offline
      </Text>
    </AudioContainer>
  )
}
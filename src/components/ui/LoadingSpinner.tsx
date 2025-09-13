import { YStack } from '@tamagui/core'
import { Spinner } from '@tamagui/spinner'
import { Text } from './Text'

interface LoadingSpinnerProps {
  size?: 'small' | 'large'
  text?: string
  color?: string
}

export function LoadingSpinner({ 
  size = 'large', 
  text,
  color = '$blue10' 
}: LoadingSpinnerProps) {
  return (
    <YStack alignItems="center" justifyContent="center" gap="$3">
      <Spinner size={size} color={color} />
      {text && (
        <Text fontSize="$3" color="$gray11" textAlign="center">
          {text}
        </Text>
      )}
    </YStack>
  )
}
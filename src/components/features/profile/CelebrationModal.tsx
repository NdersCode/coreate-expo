import React from 'react'
import { styled } from '@tamagui/core'
import { YStack, XStack } from '@tamagui/stacks'
import { Card } from './Card'
import { Text } from './Text'
import { Button } from './Button'

// Celebration modal for achievements as per user_experience_flows.md
const ModalOverlay = styled(XStack, {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: '$overlay',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$4',
  zIndex: 1000,
})

const ModalCard = styled(Card, {
  maxWidth: 320,
  width: '100%',
  alignItems: 'center',
  gap: '$4',
  variant: 'elevated',
})

const EmojiContainer = styled(XStack, {
  width: 80,
  height: 80,
  backgroundColor: '$primary',
  borderRadius: 40,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '$2',
})

interface CelebrationModalProps {
  visible: boolean
  onClose: () => void
  title: string
  message: string
  emoji?: string
  actionLabel?: string
  onAction?: () => void
}

export const CelebrationModal = ({
  visible,
  onClose,
  title,
  message,
  emoji = '🎉',
  actionLabel = 'Continue',
  onAction,
}: CelebrationModalProps) => {
  if (!visible) return null
  
  return (
    <ModalOverlay onPress={onClose}>
      <ModalCard onPress={(e) => e.stopPropagation()}>
        <EmojiContainer>
          <Text size="4xl">{emoji}</Text>
        </EmojiContainer>
        
        <YStack alignItems="center" gap="$2">
          <Text size="xl" weight="bold" color="primary" textAlign="center">
            {title}
          </Text>
          
          <Text size="md" color="secondary" textAlign="center" lineHeight="$4">
            {message}
          </Text>
        </YStack>
        
        <XStack gap="$2" width="100%">
          {onAction && (
            <Button
              variant="primary"
              fullWidth
              onPress={() => {
                onAction()
                onClose()
              }}
            >
              {actionLabel}
            </Button>
          )}
          
          <Button
            variant="secondary"
            fullWidth={!onAction}
            onPress={onClose}
          >
            {onAction ? 'Later' : 'Great!'}
          </Button>
        </XStack>
      </ModalCard>
    </ModalOverlay>
  )
}
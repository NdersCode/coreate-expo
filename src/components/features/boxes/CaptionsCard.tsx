import React from 'react'
import { styled } from '@tamagui/core'
import { Card } from './Card'
import { Text } from './Text'
import { XStack, YStack } from '@tamagui/stacks'

// Platform-specific captions cards
const CaptionsCardBase = styled(Card, {
  name: 'CaptionsCard',
  backgroundColor: '$surfaceElevated',
  borderRadius: '$3',
  padding: '$3',
})

const PlatformHeader = styled(XStack, {
  alignItems: 'center',
  gap: '$2',
  marginBottom: '$2',
})

const PlatformBadge = styled(XStack, {
  borderRadius: '$2',
  paddingHorizontal: '$2',
  paddingVertical: '$1',
  alignItems: 'center',
  justifyContent: 'center',
  
  variants: {
    platform: {
      instagram: { backgroundColor: '#E4405F' },
      tiktok: { backgroundColor: '#000000' },
      youtube: { backgroundColor: '#FF0000' },
      twitter: { backgroundColor: '#1DA1F2' },
    },
  } as const,
})

const CharCount = styled(Text, {
  variants: {
    status: {
      good: { color: '$success' },
      warning: { color: '$warning' },
      danger: { color: '$error' },
    },
  } as const,
})

interface PlatformCard {
  platform: 'instagram' | 'tiktok' | 'youtube' | 'twitter'
  caption: string
  hashtags: string[]
  charCount: number
}

interface CaptionsCardProps {
  platformCards: PlatformCard[]
  [key: string]: any
}

const platformNames = {
  instagram: 'Instagram',
  tiktok: 'TikTok', 
  youtube: 'YouTube',
  twitter: 'Twitter'
}

const platformLimits = {
  instagram: 2200,
  tiktok: 300,
  youtube: 5000,
  twitter: 280
}

const getCharCountStatus = (count: number, limit: number): 'good' | 'warning' | 'danger' => {
  if (count > limit) return 'danger'
  if (count > limit * 0.9) return 'warning'
  return 'good'
}

export const CaptionsCard = ({ platformCards, ...props }: CaptionsCardProps) => {
  return (
    <YStack gap="$3" {...props}>
      {platformCards.map((card) => {
        const limit = platformLimits[card.platform]
        const status = getCharCountStatus(card.charCount, limit)
        
        return (
          <CaptionsCardBase key={card.platform}>
            <PlatformHeader>
              <PlatformBadge platform={card.platform}>
                <Text size="xs" color="inverse" weight="medium">
                  {platformNames[card.platform]}
                </Text>
              </PlatformBadge>
              
              <CharCount size="xs" status={status}>
                {card.charCount}/{limit}
              </CharCount>
            </PlatformHeader>
            
            <YStack gap="$2">
              <Text size="sm" color="primary">
                {card.caption}
              </Text>
              
              {card.hashtags.length > 0 && (
                <XStack gap="$1" flexWrap="wrap">
                  {card.hashtags.map((hashtag, index) => (
                    <Text key={index} size="xs" color="accent">
                      #{hashtag}
                    </Text>
                  ))}
                </XStack>
              )}
            </YStack>
          </CaptionsCardBase>
        )
      })}
    </YStack>
  )
}
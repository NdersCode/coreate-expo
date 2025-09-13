import React from 'react'
import { styled } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Text } from './Text'

// Achievement badges as per complete_app_structure.md  
const BadgeContainer = styled(XStack, {
  backgroundColor: '$surfaceElevated',
  borderRadius: '$3',
  padding: '$3',
  alignItems: 'center',
  gap: '$3',
  
  variants: {
    earned: {
      true: {
        backgroundColor: '$primary',
        shadowColor: '$primary',
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      false: {
        backgroundColor: '$surface',
        opacity: 0.6,
      },
    },
    
    size: {
      sm: {
        padding: '$2',
        gap: '$2',
      },
      md: {
        padding: '$3',
        gap: '$3',
      },
      lg: {
        padding: '$4',
        gap: '$4',
      },
    },
  } as const,
  
  defaultVariants: {
    size: 'md',
  },
})

const BadgeIcon = styled(XStack, {
  width: 40,
  height: 40,
  borderRadius: 20,
  alignItems: 'center',
  justifyContent: 'center',
  
  variants: {
    earned: {
      true: {
        backgroundColor: '$primaryLight',
      },
      false: {
        backgroundColor: '$surfaceSecondary',
      },
    },
  } as const,
})

interface AchievementBadgeProps {
  title: string
  description: string
  emoji: string
  earned: boolean
  progress?: number // 0-100
  target?: number
  size?: 'sm' | 'md' | 'lg'
}

export const AchievementBadge = ({
  title,
  description,
  emoji,
  earned,
  progress,
  target,
  size = 'md',
}: AchievementBadgeProps) => {
  return (
    <BadgeContainer earned={earned} size={size}>
      <BadgeIcon earned={earned}>
        <Text size={size === 'lg' ? 'xl' : 'lg'}>
          {earned ? emoji : '🔒'}
        </Text>
      </BadgeIcon>
      
      <YStack flex={1} gap="$1">
        <Text 
          size={size === 'lg' ? 'md' : 'sm'} 
          weight="semibold" 
          color={earned ? 'inverse' : 'primary'}
        >
          {title}
        </Text>
        
        <Text 
          size={size === 'lg' ? 'sm' : 'xs'} 
          color={earned ? 'inverse' : 'secondary'}
          opacity={earned ? 0.9 : 1}
        >
          {description}
        </Text>
        
        {!earned && progress !== undefined && target && (
          <Text size="xs" color="tertiary">
            {progress}/{target} progress
          </Text>
        )}
      </YStack>
      
      {earned && (
        <Text size="xs" color="inverse" opacity={0.8}>
          ✓ Earned
        </Text>
      )}
    </BadgeContainer>
  )
}
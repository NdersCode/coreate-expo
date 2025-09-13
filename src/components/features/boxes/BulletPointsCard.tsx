import React from 'react'
import { styled } from '@tamagui/core'
import { Card } from './Card'
import { Text } from './Text'
import { XStack, YStack } from '@tamagui/stacks'

// Bullet points card with checklist style
const BulletPointsCardBase = styled(Card, {
  name: 'BulletPointsCard',
  backgroundColor: '$surfaceElevated',
  borderRadius: '$3',
  padding: '$3',
})

const CheckboxContainer = styled(XStack, {
  alignItems: 'flex-start',
  gap: '$2',
  paddingVertical: '$1',
})

const Checkbox = styled(XStack, {
  width: 18,
  height: 18,
  borderRadius: '$1',
  borderWidth: 2,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 2, // Align with text baseline
  
  variants: {
    checked: {
      true: {
        backgroundColor: '$success',
        borderColor: '$success',
      },
      false: {
        backgroundColor: 'transparent',
        borderColor: '$borderDefault',
      },
    },
  } as const,
})

interface BulletPoint {
  id: string
  text: string
  completed: boolean
}

interface BulletPointsCardProps {
  bulletPoints: BulletPoint[]
  onToggle?: (id: string) => void
  readonly?: boolean
  [key: string]: any
}

export const BulletPointsCard = ({ 
  bulletPoints, 
  onToggle,
  readonly = false,
  ...props 
}: BulletPointsCardProps) => {
  return (
    <BulletPointsCardBase {...props}>
      <Text size="sm" color="secondary" weight="medium" marginBottom="$2">
        Bullet Points ({bulletPoints.filter(bp => bp.completed).length}/{bulletPoints.length})
      </Text>
      
      <YStack gap="$1">
        {bulletPoints.map((bulletPoint) => (
          <CheckboxContainer 
            key={bulletPoint.id}
            pressStyle={!readonly ? { opacity: 0.7 } : {}}
            onPress={!readonly ? () => onToggle?.(bulletPoint.id) : undefined}
          >
            <Checkbox checked={bulletPoint.completed}>
              {bulletPoint.completed && (
                <Text size="xs" color="inverse" weight="bold">✓</Text>
              )}
            </Checkbox>
            
            <Text 
              size="sm" 
              color="primary"
              flex={1}
              textDecorationLine={bulletPoint.completed ? 'line-through' : 'none'}
              opacity={bulletPoint.completed ? 0.6 : 1}
            >
              {bulletPoint.text}
            </Text>
          </CheckboxContainer>
        ))}
      </YStack>
    </BulletPointsCardBase>
  )
}
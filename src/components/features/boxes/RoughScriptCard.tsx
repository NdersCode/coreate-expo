import React from 'react'
import { styled } from '@tamagui/core'
import { Card } from './Card'
import { Text } from './Text'
import { XStack } from '@tamagui/stacks'

// Rough script card with medium surface and "takes count" indicator
const RoughScriptCardBase = styled(Card, {
  name: 'RoughScriptCard',
  backgroundColor: '$surfaceSecondary', // Medium surface
  borderRadius: '$3',
  padding: '$3',
  
  variants: {
    hasTakes: {
      true: {
        borderLeftWidth: 3,
        borderLeftColor: '$statusScripted',
      },
    },
  } as const,
})

// Takes count badge component
const TakesBadge = styled(XStack, {
  backgroundColor: '$statusScripted',
  borderRadius: '$2',
  paddingHorizontal: '$2',
  paddingVertical: '$1',
  alignItems: 'center',
  justifyContent: 'center',
})

interface RoughScriptCardProps {
  children: React.ReactNode
  takesCount?: number
  [key: string]: any
}

export const RoughScriptCard = ({ children, takesCount, ...props }: RoughScriptCardProps) => {
  return (
    <RoughScriptCardBase hasTakes={!!takesCount} {...props}>
      {takesCount && (
        <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
          <Text size="sm" color="secondary">Rough Script</Text>
          <TakesBadge>
            <Text size="xs" color="inverse">
              {takesCount} {takesCount === 1 ? 'take' : 'takes'}
            </Text>
          </TakesBadge>
        </XStack>
      )}
      {children}
    </RoughScriptCardBase>
  )
}
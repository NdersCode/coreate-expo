import React from 'react'
import { styled } from '@tamagui/core'
import { Card } from './Card'
import { Text } from './Text'
import { XStack } from '@tamagui/stacks'

// Refined script card with purple header and AI badge
const RefinedScriptCardBase = styled(Card, {
  name: 'RefinedScriptCard',
  backgroundColor: '$surfaceElevated',
  borderRadius: '$3',
  padding: 0, // Remove padding to allow custom header
  overflow: 'hidden',
})

const PurpleHeader = styled(XStack, {
  backgroundColor: '$primary', // Purple header
  paddingHorizontal: '$3',
  paddingVertical: '$2',
  justifyContent: 'space-between',
  alignItems: 'center',
})

const AIBadge = styled(XStack, {
  backgroundColor: '$primaryLight',
  borderRadius: '$2',
  paddingHorizontal: '$2',
  paddingVertical: '$1',
  alignItems: 'center',
  justifyContent: 'center',
})

const ContentArea = styled(Card, {
  backgroundColor: 'transparent',
  padding: '$3',
  borderRadius: 0,
  shadowOpacity: 0,
})

interface RefinedScriptCardProps {
  children: React.ReactNode
  version?: number
  showAIBadge?: boolean
  [key: string]: any
}

export const RefinedScriptCard = ({ 
  children, 
  version = 1, 
  showAIBadge = true,
  ...props 
}: RefinedScriptCardProps) => {
  return (
    <RefinedScriptCardBase {...props}>
      <PurpleHeader>
        <Text size="sm" color="inverse" weight="medium">
          Refined Script v{version}
        </Text>
        {showAIBadge && (
          <AIBadge>
            <Text size="xs" color="inverse" weight="medium">
              ✨ AI
            </Text>
          </AIBadge>
        )}
      </PurpleHeader>
      <ContentArea>
        {children}
      </ContentArea>
    </RefinedScriptCardBase>
  )
}
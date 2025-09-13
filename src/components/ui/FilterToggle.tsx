import React from 'react'
import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'
import { Text } from './Text'

// Filter toggle for Active | Archived as per docs
const ToggleContainer = styled(XStack, {
  backgroundColor: '$surface',
  borderRadius: '$3',
  padding: '$1',
  alignItems: 'center',
})

const ToggleOption = styled(XStack, {
  paddingHorizontal: '$3',
  paddingVertical: '$2',
  borderRadius: '$2',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  
  variants: {
    active: {
      true: {
        backgroundColor: '$primary',
      },
      false: {
        backgroundColor: 'transparent',
        hoverStyle: {
          backgroundColor: '$surfaceSecondary',
        },
      },
    },
  } as const,
  
  pressStyle: {
    scale: 0.98,
  },
})

interface FilterToggleProps {
  options: string[]
  activeOption: string
  onOptionSelect: (option: string) => void
}

export const FilterToggle = ({ options, activeOption, onOptionSelect }: FilterToggleProps) => {
  return (
    <ToggleContainer>
      {options.map((option) => {
        const isActive = option === activeOption
        
        return (
          <ToggleOption
            key={option}
            active={isActive}
            onPress={() => onOptionSelect(option)}
          >
            <Text 
              size="sm" 
              weight="medium"
              color={isActive ? 'inverse' : 'secondary'}
            >
              {option}
            </Text>
          </ToggleOption>
        )
      })}
    </ToggleContainer>
  )
}
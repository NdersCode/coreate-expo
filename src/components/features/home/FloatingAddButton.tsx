import React, { useState } from 'react'
import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'
import { CommonIcon } from './Icon'
import { AddActionBottomSheet } from '../modals/AddActionBottomSheet'

// Center floating add button as per complete_app_structure.md
const FloatingContainer = styled(XStack, {
  position: 'absolute',
  bottom: 100, // Above tab bar
  alignSelf: 'center',
  left: '50%',
  marginLeft: -28, // Half of button width (56px)
  zIndex: 1000,
})

const AddButton = styled(XStack, {
  width: 56,
  height: 56,
  backgroundColor: '$primary',
  borderRadius: 28,
  alignItems: 'center',
  justifyContent: 'center',
  shadowColor: '$primary',
  shadowOpacity: 0.4,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 8,
  
  pressStyle: {
    scale: 0.95,
    shadowOpacity: 0.6,
  },
})

export const FloatingAddButton = () => {
  const [showBottomSheet, setShowBottomSheet] = useState(false)

  return (
    <>
      <FloatingContainer>
        <AddButton onPress={() => setShowBottomSheet(true)}>
          <CommonIcon 
            name="add" 
            size="lg" 
            color="inverse" 
            weight="semibold"
          />
        </AddButton>
      </FloatingContainer>
      
      <AddActionBottomSheet
        visible={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
      />
    </>
  )
}
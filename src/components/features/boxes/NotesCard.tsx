import { styled } from '@tamagui/core'
import { Card } from './Card'

// Notes card with plain card style as per docs
export const NotesCard = styled(Card, {
  name: 'NotesCard',
  backgroundColor: '$surfaceElevated', // Plain card style
  borderRadius: '$3',
  padding: '$3',
  
  variants: {
    editable: {
      true: {
        borderWidth: 1,
        borderColor: '$borderLight',
        hoverStyle: {
          borderColor: '$primary',
        },
      },
    },
  } as const,
})
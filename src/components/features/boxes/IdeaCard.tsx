import { styled } from '@tamagui/core'
import { Card } from './Card'

// Idea card with soft grey background as per docs
export const IdeaCard = styled(Card, {
  name: 'IdeaCard',
  backgroundColor: '$surface', // Soft grey background
  borderRadius: '$3',
  padding: '$3',
  
  variants: {
    hasAudio: {
      true: {
        // Visual indicator for audio clips
        borderLeftWidth: 3,
        borderLeftColor: '$statusIdea',
      },
    },
    
    editable: {
      true: {
        borderWidth: 1,
        borderColor: '$borderLight',
        borderStyle: 'dashed',
        hoverStyle: {
          borderColor: '$primary',
          borderStyle: 'solid',
        },
      },
    },
  } as const,
})
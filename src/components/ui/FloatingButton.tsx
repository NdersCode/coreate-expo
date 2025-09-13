import { styled } from '@tamagui/core'
import { Button as TamaguiButton } from '@tamagui/button'

// Floating action button for center add button in bottom navigation
export const FloatingButton = styled(TamaguiButton, {
  name: 'FloatingButton',
  backgroundColor: '$primary',
  color: '$textInverse',
  borderRadius: 30, // Circular
  width: 60,
  height: 60,
  
  // Center the content
  alignItems: 'center',
  justifyContent: 'center',
  
  // Floating elevation
  shadowColor: '$textPrimary',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 8,
  
  // Animations
  pressStyle: {
    scale: 0.95,
    shadowOpacity: 0.2,
  },
  
  hoverStyle: {
    backgroundColor: '$primaryLight',
    scale: 1.05,
  },
  
  variants: {
    size: {
      sm: {
        width: 48,
        height: 48,
        borderRadius: 24,
      },
      md: {
        width: 60,
        height: 60,
        borderRadius: 30,
      },
      lg: {
        width: 72,
        height: 72,
        borderRadius: 36,
      },
    },
    
    variant: {
      primary: {
        backgroundColor: '$primary',
        color: '$textInverse',
      },
      secondary: {
        backgroundColor: '$surface',
        color: '$textPrimary',
        borderWidth: 2,
        borderColor: '$primary',
      },
    },
    
    position: {
      bottomRight: {
        position: 'absolute',
        bottom: '$4',
        right: '$4',
      },
      bottomCenter: {
        position: 'absolute',
        bottom: '$4',
        left: '50%',
        transform: [{ translateX: -30 }], // Half of width for centering
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})
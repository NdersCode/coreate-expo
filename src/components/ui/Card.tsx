import { styled } from '@tamagui/core'
import { Stack } from '@tamagui/stacks'
import { tokens } from '../design-system/tokens'

// Responsive card component for Box cards and content cards
export const Card = styled(Stack, {
  name: 'Card',
  backgroundColor: tokens.colors.neutral[0],
  borderRadius: tokens.radius.md,
  padding: tokens.space[4],
  
  // Subtle shadow for elevation
  ...tokens.shadows.base,
  
  variants: {
    variant: {
      default: {
        backgroundColor: tokens.colors.neutral[0],
        borderWidth: 1,
        borderColor: tokens.colors.neutral[200],
      },
      elevated: {
        backgroundColor: tokens.colors.neutral[0],
        ...tokens.shadows.lg,
      },
      outlined: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: tokens.colors.neutral[300],
        shadowOpacity: 0,
      },
      filled: {
        backgroundColor: tokens.colors.neutral[50],
        shadowOpacity: 0,
      },
    },
    
    size: {
      xs: { padding: tokens.space[2], borderRadius: tokens.radius.sm },
      sm: { padding: tokens.space[3], borderRadius: tokens.radius.base },
      md: { padding: tokens.space[4], borderRadius: tokens.radius.md },
      lg: { padding: tokens.space[5], borderRadius: tokens.radius.lg },
      xl: { padding: tokens.space[6], borderRadius: tokens.radius.xl },
    },
    
    pressable: {
      true: {
        cursor: 'pointer',
        hoverStyle: {
          backgroundColor: tokens.colors.neutral[50],
          transform: [{ scale: 1.01 }],
        },
        pressStyle: {
          scale: 0.98,
          backgroundColor: tokens.colors.neutral[100],
        },
        animation: 'bouncy',
        animateOnly: ['transform', 'backgroundColor'],
      },
    },
    
    status: {
      idea: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.neutral[500], // Grey for ideas
      },
      scripted: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.info[500], // Blue for scripted
      },
      videoShot: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.warning[500], // Amber for video shot
      },
      videoEdited: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.primary[500], // Purple for video edited
      },
      posted: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.success[500], // Green for posted
      },
      archived: {
        borderLeftWidth: 4,
        borderLeftColor: tokens.colors.neutral[400], // Muted grey for archived
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})
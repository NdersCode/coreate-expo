import { styled } from '@tamagui/core'
import { Button as TamaguiButton } from '@tamagui/button'
import { tokens } from '../design-system/tokens'

// Modern responsive button component with design tokens
export const Button = styled(TamaguiButton, {
  name: 'Button',
  backgroundColor: tokens.colors.primary[500],
  color: tokens.colors.neutral[0],
  borderRadius: tokens.radius.base,
  fontFamily: tokens.typography.fontFamily.primary,
  fontWeight: tokens.typography.fontWeight.medium,
  cursor: 'pointer',
  animation: 'bouncy',
  animateOnly: ['transform', 'backgroundColor'],
  
  // Responsive padding
  paddingHorizontal: tokens.space[4],
  paddingVertical: tokens.space[3],
  
  pressStyle: {
    opacity: 0.8,
    scale: 0.98,
  },
  
  hoverStyle: {
    backgroundColor: tokens.colors.primary[400],
  },
  
  focusStyle: {
    backgroundColor: tokens.colors.primary[600],
  },
  
  variants: {
    variant: {
      primary: {
        backgroundColor: tokens.colors.primary[500],
        color: tokens.colors.neutral[0],
        hoverStyle: { backgroundColor: tokens.colors.primary[400] },
        pressStyle: { backgroundColor: tokens.colors.primary[600] },
      },
      secondary: {
        backgroundColor: tokens.colors.neutral[100],
        color: tokens.colors.neutral[700],
        borderWidth: 1,
        borderColor: tokens.colors.neutral[200],
        hoverStyle: { backgroundColor: tokens.colors.neutral[50] },
      },
      outline: {
        backgroundColor: 'transparent',
        color: tokens.colors.primary[500],
        borderWidth: 1,
        borderColor: tokens.colors.primary[500],
        hoverStyle: { backgroundColor: tokens.colors.primary[50] },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: tokens.colors.primary[500],
        hoverStyle: { backgroundColor: tokens.colors.primary[50] },
      },
      destructive: {
        backgroundColor: tokens.colors.error[500],
        color: tokens.colors.neutral[0],
        hoverStyle: { backgroundColor: tokens.colors.error[400] },
        pressStyle: { backgroundColor: tokens.colors.error[600] },
      },
    },
    
    size: {
      sm: {
        ...tokens.sizes.button.sm,
        fontSize: tokens.typography.fontSize.sm,
        borderRadius: tokens.radius.base,
      },
      base: {
        ...tokens.sizes.button.base,
        fontSize: tokens.typography.fontSize.base,
        borderRadius: tokens.radius.base,
      },
      lg: {
        ...tokens.sizes.button.lg,
        fontSize: tokens.typography.fontSize.lg,
        borderRadius: tokens.radius.md,
      },
    },
    
    fullWidth: {
      true: {
        width: '100%',
      },
    },
    
    disabled: {
      true: {
        opacity: 0.5,
        cursor: 'not-allowed',
        hoverStyle: {
          backgroundColor: undefined,
        },
        pressStyle: {
          opacity: 0.5,
          scale: 1,
        },
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'primary',
    size: 'base',
  },
})
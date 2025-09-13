import { styled } from '@tamagui/core'
import { Text as TamaguiText } from '@tamagui/text'

// Responsive text component with theme integration
export const Text = styled(TamaguiText, {
  name: 'Text',
  color: '$textPrimary',
  fontFamily: '$body',
  
  variants: {
    size: {
      xs: { fontSize: '$1', lineHeight: '$1' },
      sm: { fontSize: '$2', lineHeight: '$2' },
      md: { fontSize: '$3', lineHeight: '$3' },
      lg: { fontSize: '$4', lineHeight: '$4' },
      xl: { fontSize: '$5', lineHeight: '$5' },
      '2xl': { fontSize: '$6', lineHeight: '$6' },
      '3xl': { fontSize: '$7', lineHeight: '$7' },
      '4xl': { fontSize: '$8', lineHeight: '$8' },
    },
    
    weight: {
      normal: { fontWeight: '$1' },
      medium: { fontWeight: '$2' },
      semibold: { fontWeight: '$3' },
      bold: { fontWeight: '$4' },
    },
    
    color: {
      primary: { color: '$textPrimary' },
      secondary: { color: '$textSecondary' },
      tertiary: { color: '$textTertiary' },
      accent: { color: '$textAccent' },
      inverse: { color: '$textInverse' },
      success: { color: '$success' },
      error: { color: '$error' },
      warning: { color: '$warning' },
      info: { color: '$info' },
    },
    
    align: {
      left: { textAlign: 'left' },
      center: { textAlign: 'center' },
      right: { textAlign: 'right' },
    },
  } as const,
  
  defaultVariants: {
    size: 'md',
    weight: 'normal',
    color: 'primary',
    align: 'left',
  },
})
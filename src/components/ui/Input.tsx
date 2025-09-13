import { styled } from '@tamagui/core'
import { Input as TamaguiInput } from '@tamagui/input'

export const Input = styled(TamaguiInput, {
  name: 'Input',
  borderWidth: 1,
  borderColor: '$borderColor',
  borderRadius: '$4',
  paddingHorizontal: '$3',
  paddingVertical: '$2',
  fontSize: '$4',
  
  focusStyle: {
    borderColor: '$borderColorFocus',
  },
  
  variants: {
    size: {
      sm: {
        height: 36,
        fontSize: '$3',
      },
      md: {
        height: 44,
        fontSize: '$4',
      },
      lg: {
        height: 52,
        fontSize: '$5',
      },
    },
  } as const,
  
  defaultVariants: {
    size: 'md',
  },
})
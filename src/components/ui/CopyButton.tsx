import React, { useState } from 'react'
import { styled } from '@tamagui/core'
import { Button } from './Button'

// Copy button for hashtags and captions as mentioned in docs
const CopyButtonBase = styled(Button, {
  variants: {
    size: {
      xs: {
        paddingHorizontal: '$2',
        paddingVertical: '$1',
      },
      sm: {
        paddingHorizontal: '$2',
        paddingVertical: '$1.5',
      },
    },
    
    copied: {
      true: {
        backgroundColor: '$success',
        hoverStyle: {
          backgroundColor: '$success',
        },
      },
    },
  } as const,
})

interface CopyButtonProps {
  textToCopy: string
  size?: 'xs' | 'sm' | 'md'
  variant?: 'primary' | 'secondary' | 'ghost'
  onCopy?: () => void
}

export const CopyButton = ({ 
  textToCopy, 
  size = 'sm', 
  variant = 'secondary',
  onCopy 
}: CopyButtonProps) => {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = async () => {
    try {
      // For React Native, you'd use Clipboard from @react-native-clipboard/clipboard
      // For now, just simulate the copy action
      // await Clipboard.setString(textToCopy)
      
      setCopied(true)
      onCopy?.()
      
      // Reset after 2 seconds
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }
  
  return (
    <CopyButtonBase
      size={size}
      variant={variant}
      copied={copied}
      onPress={handleCopy}
    >
      {copied ? '✓ Copied' : '📋 Copy'}
    </CopyButtonBase>
  )
}
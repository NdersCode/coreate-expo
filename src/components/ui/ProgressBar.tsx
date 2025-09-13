import React from 'react'
import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'

// Progress bar for Box workflow (5 stages) as per docs
const ProgressContainer = styled(XStack, {
  alignItems: 'center',
  gap: '$1',
  paddingVertical: '$2',
})

const ProgressDot = styled(XStack, {
  width: 12,
  height: 12,
  borderRadius: 6,
  alignItems: 'center',
  justifyContent: 'center',
  
  variants: {
    status: {
      completed: {
        backgroundColor: '$primary',
      },
      current: {
        backgroundColor: '$primary',
        borderWidth: 2,
        borderColor: '$primaryLight',
      },
      pending: {
        backgroundColor: '$borderDefault',
      },
    },
  } as const,
})

const ProgressLine = styled(XStack, {
  height: 2,
  flex: 1,
  
  variants: {
    completed: {
      true: {
        backgroundColor: '$primary',
      },
      false: {
        backgroundColor: '$borderDefault',
      },
    },
  } as const,
})

interface ProgressBarProps {
  currentStep: number // 1-5 (Idea, Scripted, Video Shot, Video Edited, Posted)
  totalSteps?: number
}

export const ProgressBar = ({ currentStep, totalSteps = 5 }: ProgressBarProps) => {
  return (
    <ProgressContainer>
      {Array.from({ length: totalSteps }, (_, index) => {
        const stepNumber = index + 1
        const isCompleted = stepNumber < currentStep
        const isCurrent = stepNumber === currentStep
        const isPending = stepNumber > currentStep
        
        return (
          <React.Fragment key={stepNumber}>
            <ProgressDot 
              status={isCompleted ? 'completed' : isCurrent ? 'current' : 'pending'}
            />
            {stepNumber < totalSteps && (
              <ProgressLine completed={isCompleted} />
            )}
          </React.Fragment>
        )
      })}
    </ProgressContainer>
  )
}
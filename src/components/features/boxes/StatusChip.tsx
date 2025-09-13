import { styled } from '@tamagui/core'
import { XStack } from '@tamagui/stacks'
import { Text } from './Text'

// Status chip for Box status display as per docs
const StatusChipContainer = styled(XStack, {
  paddingHorizontal: '$2',
  paddingVertical: '$1',
  borderRadius: '$2',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$1',
  
  variants: {
    status: {
      idea: {
        backgroundColor: '$statusIdea',
      },
      scripted: {
        backgroundColor: '$statusScripted',
      },
      videoShot: {
        backgroundColor: '$statusVideoShot',
      },
      videoEdited: {
        backgroundColor: '$statusVideoEdited',
      },
      posted: {
        backgroundColor: '$statusPosted',
      },
      archived: {
        backgroundColor: '$statusArchived',
      },
    },
  } as const,
})

interface StatusChipProps {
  status: 'idea' | 'scripted' | 'videoShot' | 'videoEdited' | 'posted' | 'archived'
}

const statusConfig = {
  idea: { emoji: '💡', label: 'Idea' },
  scripted: { emoji: '📝', label: 'Scripted' },
  videoShot: { emoji: '🎥', label: 'Video Shot' },
  videoEdited: { emoji: '✂️', label: 'Video Edited' },
  posted: { emoji: '📢', label: 'Posted' },
  archived: { emoji: '🗂', label: 'Archived' },
}

export const StatusChip = ({ status }: StatusChipProps) => {
  const config = statusConfig[status]
  
  return (
    <StatusChipContainer status={status}>
      <Text size="xs">{config.emoji}</Text>
      <Text size="xs" color="inverse" weight="medium">
        {config.label}
      </Text>
    </StatusChipContainer>
  )
}
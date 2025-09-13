import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'
import { StatusChip } from './StatusChip'

interface BoxCardProps {
  id: string
  title: string
  description: string
  status: 'draft' | 'active' | 'completed' | 'archived'
  updatedAt: Date
  onPress: (id: string) => void
}

export function BoxCard({ id, title, description, status, updatedAt, onPress }: BoxCardProps) {
  return (
    <Card 
      padding="$4" 
      pressStyle={{ backgroundColor: '$gray3' }}
      onPress={() => onPress(id)}
    >
      <YStack gap="$3">
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$5" fontWeight="bold" flex={1}>
            {title}
          </Text>
          <StatusChip status={status} />
        </XStack>
        
        <Text color="$gray11" numberOfLines={2}>
          {description}
        </Text>
        
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$2" color="$gray10">
            Updated {updatedAt.toLocaleDateString()}
          </Text>
        </XStack>
      </YStack>
    </Card>
  )
}
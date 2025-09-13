import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'

interface ContentItem {
  id: string
  type: 'idea' | 'script' | 'note' | 'audio' | 'caption'
  title: string
  content: string
  createdAt: Date
}

interface ContentSectionProps {
  title: string
  type: 'ideas' | 'scripts' | 'notes' | 'captions'
  items: ContentItem[]
  onAddItem: () => void
  onItemPress: (itemId: string) => void
}

export function ContentSection({ title, type, items, onAddItem, onItemPress }: ContentSectionProps) {
  const getEmptyMessage = () => {
    switch (type) {
      case 'ideas': return 'No ideas yet. Add your first creative spark!'
      case 'scripts': return 'No scripts yet. Turn your ideas into content!'
      case 'notes': return 'No notes yet. Capture your thoughts!'
      case 'captions': return 'No captions yet. Create engaging text!'
      default: return 'No content yet'
    }
  }

  return (
    <Card padding="$4">
      <YStack gap="$3">
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$5" fontWeight="bold">
            {title}
          </Text>
          <Button size="sm" onPress={onAddItem}>
            Add {type.slice(0, -1)}
          </Button>
        </XStack>
        
        <YStack gap="$2">
          {items.map((item) => (
            <XStack
              key={item.id}
              justifyContent="space-between"
              alignItems="center"
              padding="$3"
              backgroundColor="$gray2"
              borderRadius="$3"
              pressStyle={{ backgroundColor: '$gray3' }}
              onPress={() => onItemPress(item.id)}
            >
              <YStack flex={1} gap="$1">
                <Text fontWeight="500">{item.title}</Text>
                <Text fontSize="$2" color="$gray11" numberOfLines={1}>
                  {item.content}
                </Text>
              </YStack>
              <Text fontSize="$1" color="$gray10">
                {item.createdAt.toLocaleDateString()}
              </Text>
            </XStack>
          ))}
          
          {items.length === 0 && (
            <Text color="$gray11" textAlign="center" padding="$4">
              {getEmptyMessage()}
            </Text>
          )}
        </YStack>
      </YStack>
    </Card>
  )
}
import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'

interface LibraryStats {
  totalBoxes: number
  totalContent: number
  totalWords: number
  totalMinutes: number
}

interface LibraryGridProps {
  stats: LibraryStats
}

export function LibraryGrid({ stats }: LibraryGridProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const formatTime = (minutes: number) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60)
      const remainingMinutes = minutes % 60
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
    }
    return `${minutes}m`
  }

  const gridItems = [
    {
      label: 'Boxes Created',
      value: formatNumber(stats.totalBoxes),
      icon: '📦'
    },
    {
      label: 'Content Pieces',
      value: formatNumber(stats.totalContent),
      icon: '📝'
    },
    {
      label: 'Words Written',
      value: formatNumber(stats.totalWords),
      icon: '✍️'
    },
    {
      label: 'Audio Recorded',
      value: formatTime(stats.totalMinutes),
      icon: '🎙️'
    }
  ]

  return (
    <Card padding="$4">
      <YStack gap="$4">
        <Text fontSize="$5" fontWeight="bold">
          Your Library
        </Text>
        
        <XStack gap="$3" flexWrap="wrap">
          {gridItems.map((item, index) => (
            <YStack
              key={index}
              flex={1}
              minWidth={120}
              padding="$3"
              backgroundColor="$gray2"
              borderRadius="$3"
              alignItems="center"
              gap="$2"
            >
              <Text fontSize="$6">{item.icon}</Text>
              <Text fontSize="$5" fontWeight="bold" textAlign="center">
                {item.value}
              </Text>
              <Text fontSize="$2" color="$gray11" textAlign="center">
                {item.label}
              </Text>
            </YStack>
          ))}
        </XStack>
      </YStack>
    </Card>
  )
}
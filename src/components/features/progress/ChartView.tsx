import React from 'react'
import { styled } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Text } from './Text'

// Weekly 7-bar chart as per complete_app_structure.md
const ChartContainer = styled(YStack, {
  backgroundColor: '$surfaceElevated',
  borderRadius: '$4',
  padding: '$4',
  gap: '$3',
})

const BarsContainer = styled(XStack, {
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  height: 120,
  gap: '$1',
})

const ChartBar = styled(YStack, {
  backgroundColor: '$surface',
  borderRadius: '$1',
  alignItems: 'center',
  justifyContent: 'flex-end',
  minHeight: 20,
  flex: 1,
  maxWidth: 32,
  
  variants: {
    hasActivity: {
      true: {
        backgroundColor: '$primary',
      },
      false: {
        backgroundColor: '$surface',
      },
    },
  } as const,
})

const DayLabel = styled(Text, {
  textAlign: 'center',
  marginTop: '$1',
})

interface WeeklyData {
  day: string // 'Mon', 'Tue', etc.
  value: number // 0-100 percentage
  label: string // Full day name
}

interface WeeklyChartProps {
  data: WeeklyData[]
  title?: string
  maxValue?: number
}

export const WeeklyChart = ({ 
  data, 
  title = "This Week's Progress", 
  maxValue = 100 
}: WeeklyChartProps) => {
  return (
    <ChartContainer>
      <Text size="lg" weight="semibold" color="primary">
        {title}
      </Text>
      
      <BarsContainer>
        {data.map((item) => {
          const heightPercentage = (item.value / maxValue) * 100
          const hasActivity = item.value > 0
          
          return (
            <YStack key={item.day} alignItems="center" flex={1}>
              <ChartBar
                hasActivity={hasActivity}
                height={Math.max(20, (heightPercentage / 100) * 100)}
              >
                {hasActivity && (
                  <Text size="xs" color="inverse" paddingBottom="$1">
                    {item.value}
                  </Text>
                )}
              </ChartBar>
              
              <DayLabel size="xs" color="secondary">
                {item.day}
              </DayLabel>
            </YStack>
          )
        })}
      </BarsContainer>
    </ChartContainer>
  )
}
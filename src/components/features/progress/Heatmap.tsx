import React from 'react'
import { styled } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Text } from './Text'

// Monthly heatmap calendar as per complete_app_structure.md
const HeatmapContainer = styled(YStack, {
  backgroundColor: '$surfaceElevated',
  borderRadius: '$4',
  padding: '$4',
  gap: '$3',
})

const CalendarGrid = styled(YStack, {
  gap: '$1',
})

const WeekRow = styled(XStack, {
  gap: '$1',
  justifyContent: 'space-between',
})

const DayCell = styled(XStack, {
  width: 28,
  height: 28,
  borderRadius: '$1',
  alignItems: 'center',
  justifyContent: 'center',
  
  variants: {
    intensity: {
      0: { backgroundColor: '$surface' },
      1: { backgroundColor: '$primaryLight', opacity: 0.3 },
      2: { backgroundColor: '$primaryLight', opacity: 0.5 },
      3: { backgroundColor: '$primary', opacity: 0.7 },
      4: { backgroundColor: '$primary', opacity: 1 },
    },
    
    isToday: {
      true: {
        borderWidth: 2,
        borderColor: '$primary',
      },
    },
    
    isSelected: {
      true: {
        borderWidth: 1,
        borderColor: '$textAccent',
      },
    },
  } as const,
})

const LegendContainer = styled(XStack, {
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: '$2',
})

const LegendScale = styled(XStack, {
  alignItems: 'center',
  gap: '$1',
})

interface DayData {
  date: Date
  value: number // 0-4 intensity
  isToday?: boolean
}

interface MonthlyHeatmapProps {
  data: DayData[]
  title?: string
  onDayPress?: (date: Date) => void
}

export const MonthlyHeatmap = ({ 
  data, 
  title = "Monthly Activity", 
  onDayPress 
}: MonthlyHeatmapProps) => {
  // Create weeks array from data
  const weeks: DayData[][] = []
  let currentWeek: DayData[] = []
  
  data.forEach((day, index) => {
    currentWeek.push(day)
    
    // If Sunday (end of week) or last day
    if (day.date.getDay() === 0 || index === data.length - 1) {
      weeks.push([...currentWeek])
      currentWeek = []
    }
  })
  
  return (
    <HeatmapContainer>
      <Text size="lg" weight="semibold" color="primary">
        {title}
      </Text>
      
      <CalendarGrid>
        {weeks.map((week, weekIndex) => (
          <WeekRow key={weekIndex}>
            {week.map((day) => (
              <DayCell
                key={day.date.toISOString()}
                intensity={Math.min(4, Math.max(0, day.value)) as 0 | 1 | 2 | 3 | 4}
                isToday={day.isToday}
                onPress={() => onDayPress?.(day.date)}
                pressStyle={{ scale: 0.95 }}
              >
                <Text size="xs" color={day.value > 2 ? 'inverse' : 'secondary'}>
                  {day.date.getDate()}
                </Text>
              </DayCell>
            ))}
          </WeekRow>
        ))}
      </CalendarGrid>
      
      <LegendContainer>
        <Text size="xs" color="tertiary">Less</Text>
        <LegendScale>
          {[0, 1, 2, 3, 4].map((intensity) => (
            <DayCell
              key={intensity}
              intensity={intensity as 0 | 1 | 2 | 3 | 4}
              width={12}
              height={12}
            />
          ))}
        </LegendScale>
        <Text size="xs" color="tertiary">More</Text>
      </LegendContainer>
    </HeatmapContainer>
  )
}
import React from 'react'
import { YStack } from '@tamagui/stacks'
import { ScrollView } from '@tamagui/scroll-view'
import { Text, WeeklyChart, MonthlyHeatmap, AchievementBadge } from '../../components/ui'

// Sample data for demonstration
const weeklyData = [
  { day: 'Mon', value: 80, label: 'Monday' },
  { day: 'Tue', value: 60, label: 'Tuesday' },
  { day: 'Wed', value: 100, label: 'Wednesday' },
  { day: 'Thu', value: 40, label: 'Thursday' },
  { day: 'Fri', value: 90, label: 'Friday' },
  { day: 'Sat', value: 20, label: 'Saturday' },
  { day: 'Sun', value: 70, label: 'Sunday' },
]

const monthlyData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(2024, 0, i + 1),
  value: Math.floor(Math.random() * 5),
  isToday: i === 15,
}))

const achievements = [
  {
    title: 'First Script',
    description: 'Complete your first script',
    emoji: '📝',
    earned: true,
  },
  {
    title: 'Week Streak',
    description: 'Create content for 7 days',
    emoji: '🔥',
    earned: false,
    progress: 5,
    target: 7,
  },
]

const ProgressScreen = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack padding="$4" gap="$4">
        <Text size="xl" weight="bold" color="primary">
          Progress
        </Text>
        
        <WeeklyChart data={weeklyData} />
        
        <MonthlyHeatmap data={monthlyData} />
        
        <YStack gap="$3">
          <Text size="lg" weight="semibold" color="primary">
            Achievements
          </Text>
          
          {achievements.map((achievement, index) => (
            <AchievementBadge
              key={index}
              title={achievement.title}
              description={achievement.description}
              emoji={achievement.emoji}
              earned={achievement.earned}
              progress={achievement.progress}
              target={achievement.target}
            />
          ))}
        </YStack>
      </YStack>
    </ScrollView>
  )
}

export default ProgressScreen
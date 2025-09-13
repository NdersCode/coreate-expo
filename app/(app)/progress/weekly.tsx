import { YStack, Text } from '@tamagui/core';

export default function WeeklyProgressScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Weekly Progress
      </Text>
      <Text color="$gray10">
        Track your weekly content creation patterns and achievements.
      </Text>
    </YStack>
  );
}
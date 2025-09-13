import { YStack, Text } from '@tamagui/core';

export default function DailyProgressScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Daily Progress
      </Text>
      <Text color="$gray10">
        View your daily content creation progress and streaks.
      </Text>
    </YStack>
  );
}
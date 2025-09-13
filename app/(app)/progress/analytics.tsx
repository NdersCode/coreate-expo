import { YStack, Text } from '@tamagui/core';

export default function AnalyticsScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Analytics
      </Text>
      <Text color="$gray10">
        Analyze your content creation patterns and performance metrics.
      </Text>
    </YStack>
  );
}
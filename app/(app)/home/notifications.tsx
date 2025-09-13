import { YStack, Text } from '@tamagui/core';

export default function NotificationsScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Notifications
      </Text>
      <Text color="$gray10">
        Your notifications will appear here.
      </Text>
    </YStack>
  );
}
import { YStack, Text } from '@tamagui/core';

export default function CreateBoxScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Create New Box
      </Text>
      <Text color="$gray10">
        Create a new content box here.
      </Text>
    </YStack>
  );
}
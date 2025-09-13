import { YStack, Text } from '@tamagui/core';

export default function ContentLibraryScreen() {
  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Content Library
      </Text>
      <Text color="$gray10">
        Browse and manage your complete content library.
      </Text>
    </YStack>
  );
}
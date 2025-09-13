import { YStack, Text, Button } from '@tamagui/core';
import { router } from 'expo-router';

export default function AddContentModal() {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Add Content
      </Text>
      <Text color="$gray10" textAlign="center" marginBottom="$6">
        Choose how you'd like to add new content to your collection.
      </Text>
      <Button onPress={() => router.back()}>
        Close
      </Button>
    </YStack>
  );
}
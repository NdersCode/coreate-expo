import { YStack, Text, Button } from '@tamagui/core';
import { router } from 'expo-router';

export default function UpgradeModal() {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Upgrade Plan
      </Text>
      <Text color="$gray10" textAlign="center" marginBottom="$6">
        Unlock premium features and expand your content creation capabilities.
      </Text>
      <Button onPress={() => router.back()}>
        Close
      </Button>
    </YStack>
  );
}
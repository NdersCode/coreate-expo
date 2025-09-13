import { YStack, Text, Button } from '@tamagui/core';
import { router, useLocalSearchParams } from 'expo-router';

export default function BoxDetailModal() {
  const { id } = useLocalSearchParams();

  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Box Details
      </Text>
      <Text color="$gray10" textAlign="center" marginBottom="$6">
        Detailed view for Box ID: {id}
      </Text>
      <Button onPress={() => router.back()}>
        Close
      </Button>
    </YStack>
  );
}
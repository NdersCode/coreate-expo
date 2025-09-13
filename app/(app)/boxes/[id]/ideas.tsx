import { useLocalSearchParams } from 'expo-router';
import { YStack, Text } from '@tamagui/core';

export default function BoxIdeasScreen() {
  const { id } = useLocalSearchParams();

  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Box Ideas
      </Text>
      <Text color="$gray10">
        Managing ideas for Box ID: {id}
      </Text>
    </YStack>
  );
}
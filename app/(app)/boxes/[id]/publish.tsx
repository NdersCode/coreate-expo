import { useLocalSearchParams } from 'expo-router';
import { YStack, Text } from '@tamagui/core';

export default function PublishBoxScreen() {
  const { id } = useLocalSearchParams();

  return (
    <YStack flex={1} padding="$4">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Publish Box
      </Text>
      <Text color="$gray10">
        Publishing content from Box ID: {id}
      </Text>
    </YStack>
  );
}
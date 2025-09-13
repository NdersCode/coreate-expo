import { YStack, Text, Button } from '@tamagui/core';
import { router } from 'expo-router';

export default function AudioRecorderModal() {
  return (
    <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
      <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
        Audio Recorder
      </Text>
      <Text color="$gray10" textAlign="center" marginBottom="$6">
        Record voice memos and audio notes for your content.
      </Text>
      <Button onPress={() => router.back()}>
        Close
      </Button>
    </YStack>
  );
}
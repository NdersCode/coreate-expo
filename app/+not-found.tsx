import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { YStack, Text, Button } from '@tamagui/core';
import { Link } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <YStack flex={1} alignItems="center" justifyContent="center" padding="$4">
        <Text fontSize="$6" fontWeight="bold" marginBottom="$4">
          This screen doesn't exist.
        </Text>
        <Link href="/" asChild>
          <Button>
            Go to home screen
          </Button>
        </Link>
      </YStack>
    </>
  );
}
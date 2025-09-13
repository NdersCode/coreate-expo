import { Stack } from 'expo-router';

export default function ProgressLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Progress Overview',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="daily" 
        options={{ 
          title: 'Daily Progress',
          headerShown: true 
        }} 
      />
      <Stack.Screen 
        name="weekly" 
        options={{ 
          title: 'Weekly Progress',
          headerShown: true 
        }} 
      />
      <Stack.Screen 
        name="analytics" 
        options={{ 
          title: 'Analytics',
          headerShown: true 
        }} 
      />
    </Stack>
  );
}
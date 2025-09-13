import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Profile',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="library" 
        options={{ 
          title: 'Content Library',
          headerShown: true 
        }} 
      />
    </Stack>
  );
}
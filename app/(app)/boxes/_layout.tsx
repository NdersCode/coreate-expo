import { Stack } from 'expo-router';

export default function BoxesLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Boxes',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="[id]" 
        options={{ 
          title: 'Box Details',
          headerShown: true 
        }} 
      />
      <Stack.Screen 
        name="create" 
        options={{ 
          title: 'Create Box',
          headerShown: true,
          presentation: 'modal'
        }} 
      />
    </Stack>
  );
}
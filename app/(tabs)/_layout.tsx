import { Stack } from 'expo-router';

// Use Stack to render the nested screens without the bottom tab bar
export default function TabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="explore" options={{ headerShown: false }} />
    </Stack>
  );
}

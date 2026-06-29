import { Stack } from 'expo-router';

export default function FinanceLayout() {
  return (
    <Stack screenOptions={{ 
      headerStyle: { backgroundColor: '#0f172a' },
      headerTintColor: '#f8fafc',
    }}>
      <Stack.Screen name="index" options={{ title: 'Markets' }} />
      <Stack.Screen name="bursa" options={{ title: 'Bursa Malaysia' }} />
      <Stack.Screen name="sgx" options={{ title: 'SGX Singapore' }} />
      <Stack.Screen name="us" options={{ title: 'US Markets' }} />
    </Stack>
  );
}

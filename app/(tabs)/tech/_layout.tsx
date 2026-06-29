import { Stack } from 'expo-router';

export default function TechLayout() {
  return (
    <Stack screenOptions={{ 
      headerStyle: { backgroundColor: '#0f172a' },
      headerTintColor: '#f8fafc',
    }}>
      <Stack.Screen name="index" options={{ title: 'Tech Radar' }} />
      <Stack.Screen name="ai/index" options={{ title: 'AI (Python, ML)' }} />
      <Stack.Screen name="ai/llm" options={{ title: 'LLM' }} />
      <Stack.Screen name="ai/agent" options={{ title: 'AI Agents' }} />
      <Stack.Screen name="react/index" options={{ title: 'React Ecosystem' }} />
      <Stack.Screen name="react/native" options={{ title: 'React Native' }} />
      <Stack.Screen name="react/web" options={{ title: 'React Web' }} />
      <Stack.Screen name="mobile/index" options={{ title: 'Native Mobile' }} />
      <Stack.Screen name="mobile/android" options={{ title: 'Android (Java/Kotlin)' }} />
      <Stack.Screen name="mobile/ios" options={{ title: 'iOS (ObjC/Swift)' }} />
      <Stack.Screen name="level-detail" options={({ route }) => ({ title: (route.params as any)?.level ?? 'Level' })} />
    </Stack>
  );
}

import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

const levels = [
  {
    level: 'Beginner',
    color: '#22c55e',
    icon: '🌱',
    tagline: 'New to mobile development',
    topics: ['Expo Setup & First App', 'Core Components (View, Text, Image)', 'StyleSheet & Flexbox', 'useState & Navigation Basics'],
    content: [
      { title: 'Expo Setup', body: 'Expo is the easiest way to start building with React Native. Install with `npx create-expo-app my-app`, then run `npx expo start`. Scan the QR code with Expo Go on your phone to instantly see your app. No Xcode or Android Studio needed to get started.' },
      { title: 'Flexbox in RN', body: 'React Native uses Flexbox for layout, but with a key difference: the default `flexDirection` is `column` (not `row` like on the web). Use `justifyContent` to align on the main axis and `alignItems` for the cross axis. Mastering this is fundamental to every RN layout.' },
    ]
  },
  {
    level: 'Intermediate',
    color: '#f59e0b',
    icon: '⚡',
    tagline: 'Built apps, ready to go deeper',
    topics: ['React Navigation (Stack, Tab, Drawer)', 'Reanimated 2 & Gesture Handler', 'AsyncStorage & MMKV', 'Context API & State Management'],
    content: [
      { title: 'Reanimated 2', body: 'React Native Reanimated 2 runs animations on the UI thread using worklets, avoiding the JS bridge entirely. This enables 60+ fps animations even when the JS thread is busy. Use `useSharedValue`, `useAnimatedStyle`, and `withSpring`/`withTiming` to build fluid interactions.' },
      { title: 'Expo Router', body: 'Expo Router brings file-based routing to React Native (like Next.js). Files in the `app/` directory automatically become routes. Use `(groups)` for shared layouts, `[param]` for dynamic routes, and the `Link` component or `useRouter()` hook for navigation.' },
    ]
  },
  {
    level: 'Advanced',
    color: '#f43f5e',
    icon: '🔥',
    tagline: 'Production apps & deep optimization',
    topics: ['Native Modules (JSI)', 'New Architecture (Fabric + TurboModules)', 'Performance Profiling (Flipper, Hermes)', 'CI/CD with EAS Build'],
    content: [
      { title: 'JSI & Native Modules', body: 'The JavaScript Interface (JSI) allows JS to hold direct references to C++ objects, enabling synchronous communication between JS and native. This replaces the old bridge-based NativeModules. Use it to build high-performance native modules in C++ that are called directly from JS.' },
      { title: 'New Architecture', body: 'The New Architecture consists of Fabric (new renderer using C++ shared core across iOS/Android) and TurboModules (lazy-loaded native modules via JSI). Enabled by default in RN 0.76+. It eliminates async bridge overhead and enables concurrent rendering capabilities.' },
    ]
  },
];

export default function ReactNativeScreen() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>React Native</Text>
        <Text style={styles.subtitle}>Mobile App Development</Text>

        {levels.map((lvl, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, { borderLeftColor: lvl.color }]}
            onPress={() => router.push({ pathname: '/(tabs)/tech/level-detail' as any, params: { level: lvl.level, topic: 'React Native', data: JSON.stringify(lvl) } })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.icon}>{lvl.icon}</Text>
              <View style={styles.cardHeaderText}>
                <Text style={[styles.levelTitle, { color: lvl.color }]}>{lvl.level}</Text>
                <Text style={styles.tagline}>{lvl.tagline}</Text>
              </View>
            </View>
            <View style={styles.topicsContainer}>
              {lvl.topics.map((t, j) => (
                <View key={j} style={styles.topicRow}>
                  <Text style={[styles.dot, { color: lvl.color }]}>›</Text>
                  <Text style={styles.topicText}>{t}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 28, fontWeight: 'bold', color: '#f8fafc', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#94a3b8', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 10, marginBottom: 16, borderLeftWidth: 4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 28, marginRight: 12 },
  cardHeaderText: { flex: 1 },
  levelTitle: { fontSize: 20, fontWeight: '700', marginBottom: 2 },
  tagline: { color: '#64748b', fontSize: 13 },
  topicsContainer: { marginLeft: 4 },
  topicRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  dot: { fontSize: 18, marginRight: 8 },
  topicText: { color: '#cbd5e1', fontSize: 14 },
});

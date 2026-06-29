import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

const levels = [
  {
    level: 'Beginner',
    color: '#22c55e',
    icon: '🌱',
    tagline: 'New to web development',
    topics: ['JSX & Components', 'State & Props', 'Event Handling', 'Create React App / Vite'],
    content: [
      { title: 'JSX & Components', body: 'JSX is a syntax extension that looks like HTML inside JavaScript. React components are functions that return JSX. Think of a component as a custom HTML tag you define. Props are how you pass data into a component from its parent, just like HTML attributes.' },
      { title: 'State with useState', body: 'State is data that changes over time and causes the UI to re-render. Use the `useState` hook: `const [count, setCount] = useState(0)`. Call `setCount(count + 1)` to update it. React will re-render the component and reflect the new value in the UI.' },
    ]
  },
  {
    level: 'Intermediate',
    color: '#f59e0b',
    icon: '⚡',
    tagline: 'Built apps, want to scale',
    topics: ['useEffect & useCallback', 'Context API & Zustand', 'Next.js App Router', 'React Query / SWR'],
    content: [
      { title: 'Next.js App Router', body: 'The Next.js App Router (introduced in v13) uses the `app/` directory with Server Components by default. Files named `page.tsx` become routes, `layout.tsx` wrap pages with shared UI, and `loading.tsx` provides automatic suspense boundaries. This makes full-stack React much simpler.' },
      { title: 'React Query', body: 'React Query manages server state (data fetching, caching, synchronization). Instead of useEffect + useState for API calls, use `useQuery({ queryKey: ["todos"], queryFn: fetchTodos })`. It handles loading/error states, background refetching, and cache invalidation automatically.' },
    ]
  },
  {
    level: 'Advanced',
    color: '#f43f5e',
    icon: '🔥',
    tagline: 'Deep React & performance optimization',
    topics: ['React Server Components', 'SSR vs SSG vs ISR', 'React Compiler', 'Web Vitals & Performance'],
    content: [
      { title: 'React Server Components', body: 'RSCs run only on the server and are never sent to the client as JS. They can directly access databases, file systems, and secrets. They reduce bundle size significantly. Client components (marked with "use client") handle interactivity. Mixing both is the modern React paradigm.' },
      { title: 'React Compiler', body: 'React Compiler (formerly React Forget) automatically memoizes your components and hooks at compile time. This means you no longer need manual `useMemo`, `useCallback`, or `memo` in most cases. It analyzes your code\'s data flow and inserts memoization only where it\'s safe and beneficial.' },
    ]
  },
];

export default function ReactWebScreen() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>React Web</Text>
        <Text style={styles.subtitle}>Modern Web Development</Text>

        {levels.map((lvl, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, { borderLeftColor: lvl.color }]}
            onPress={() => router.push({ pathname: '/(tabs)/tech/level-detail' as any, params: { level: lvl.level, topic: 'React Web', data: JSON.stringify(lvl) } })}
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

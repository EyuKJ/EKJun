import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

const sections = [
  { title: 'AI (Python, ML)', path: '/(tabs)/tech/ai', desc: 'LLM · Agents · ML Models', emoji: '🤖' },
  { title: 'React Ecosystem', path: '/(tabs)/tech/react', desc: 'React Native · React Web', emoji: '⚛️' },
];

export default function TechIndex() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Tech Deep Dive</Text>
        <Text style={styles.subtitle}>Tap a section to explore topics & learning paths</Text>
        {sections.map((sec, i) => (
          <TouchableOpacity key={i} style={styles.card} onPress={() => router.push(sec.path as any)}>
            <View style={styles.cardRow}>
              <Text style={styles.emoji}>{sec.emoji}</Text>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{sec.title}</Text>
                <Text style={styles.cardDesc}>{sec.desc}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#64748b', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 10, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#38bdf8' },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  emoji: { fontSize: 28, marginRight: 14 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#38bdf8', marginBottom: 4 },
  cardDesc: { color: '#94a3b8', fontSize: 13 },
  arrow: { color: '#64748b', fontSize: 22 },
});

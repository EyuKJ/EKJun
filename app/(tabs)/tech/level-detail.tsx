import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

type ContentItem = { title: string; body: string };
type LevelData = {
  level: string;
  color: string;
  icon: string;
  tagline: string;
  topics: string[];
  content: ContentItem[];
};

const levelColors: Record<string, string> = {
  Beginner: '#22c55e',
  Intermediate: '#f59e0b',
  Advanced: '#f43f5e',
};

const levelIcons: Record<string, string> = {
  Beginner: '🌱',
  Intermediate: '⚡',
  Advanced: '🔥',
};

export default function LevelDetailScreen() {
  const params = useLocalSearchParams<{ level: string; topic: string; data: string }>();
  
  let levelData: LevelData | null = null;
  try {
    levelData = JSON.parse(params.data ?? '{}');
  } catch {}

  const color = levelColors[params.level] ?? '#38bdf8';
  const icon = levelIcons[params.level] ?? '📖';

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.icon}>{icon}</Text>
          <Text style={[styles.levelBadge, { color }]}>{params.level}</Text>
          <Text style={styles.topicName}>{params.topic}</Text>
          <Text style={styles.tagline}>{levelData?.tagline}</Text>
        </View>

        {/* Topic overview */}
        <View style={[styles.topicsCard, { borderColor: color }]}>
          <Text style={[styles.sectionTitle, { color }]}>What You'll Learn</Text>
          {levelData?.topics.map((t, i) => (
            <View key={i} style={styles.topicRow}>
              <Text style={[styles.checkmark, { color }]}>✓</Text>
              <Text style={styles.topicText}>{t}</Text>
            </View>
          ))}
        </View>

        {/* Learning content cards */}
        <Text style={styles.contentHeader}>Learning Content</Text>
        {levelData?.content.map((item, i) => (
          <View key={i} style={styles.contentCard}>
            <View style={[styles.contentAccent, { backgroundColor: color }]} />
            <View style={styles.contentBody}>
              <Text style={styles.contentTitle}>{item.title}</Text>
              <Text style={styles.contentText}>{item.body}</Text>
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerSection: { alignItems: 'center', paddingVertical: 24, marginBottom: 16 },
  icon: { fontSize: 48, marginBottom: 8 },
  levelBadge: { fontSize: 28, fontWeight: '800', marginBottom: 4 },
  topicName: { fontSize: 16, color: '#94a3b8', marginBottom: 6 },
  tagline: { fontSize: 14, color: '#64748b', textAlign: 'center', paddingHorizontal: 20 },
  topicsCard: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, marginBottom: 20, borderWidth: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  topicRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  checkmark: { fontSize: 15, fontWeight: 'bold', marginRight: 10, width: 20 },
  topicText: { color: '#cbd5e1', fontSize: 14, flex: 1 },
  contentHeader: { fontSize: 18, fontWeight: '700', color: '#f8fafc', marginBottom: 12 },
  contentCard: { backgroundColor: '#1e293b', borderRadius: 10, marginBottom: 16, flexDirection: 'row', overflow: 'hidden' },
  contentAccent: { width: 4 },
  contentBody: { flex: 1, padding: 16 },
  contentTitle: { fontSize: 16, fontWeight: '700', color: '#f8fafc', marginBottom: 8 },
  contentText: { fontSize: 14, color: '#94a3b8', lineHeight: 22 },
});

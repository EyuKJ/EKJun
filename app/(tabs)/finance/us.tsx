import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

const news = [
  {
    title: 'S&P 500 Hits New All-Time High Amid AI-Driven Tech Rally',
    summary: 'The S&P 500 closed at a record high on Tuesday, fueled by blowout earnings from NVIDIA and Microsoft. The Nasdaq Composite gained 1.2%, with semiconductor stocks leading the charge.',
    source: 'Wall Street Journal',
    time: '3h ago',
    url: 'https://www.wsj.com/markets',
    tag: 'Equities'
  },
  {
    title: 'Federal Reserve Signals Potential September Rate Cut',
    summary: 'Fed Chair Jerome Powell hinted at the possibility of a rate reduction in September if inflation continues to cool. Bond markets rallied, with the 10-year Treasury yield falling 8 basis points to 4.21%.',
    source: 'Bloomberg',
    time: '5h ago',
    url: 'https://www.bloomberg.com/markets',
    tag: 'Macro'
  },
  {
    title: 'NVIDIA Reports Record Revenue; Blackwell Demand Outstrips Supply',
    summary: 'NVIDIA posted a 122% year-over-year revenue increase driven by its data center segment. CEO Jensen Huang said demand for its next-gen Blackwell GPUs "significantly exceeds supply" through the end of the year.',
    source: 'Reuters',
    time: '7h ago',
    url: 'https://www.reuters.com/technology',
    tag: 'Earnings'
  },
];

export default function USScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>US Markets</Text>
        <Text style={styles.subtitle}>S&P 500 · Nasdaq · Today's News</Text>

        {news.map((item, i) => (
          <TouchableOpacity key={i} style={styles.card} onPress={() => Linking.openURL(item.url)}>
            <View style={styles.tagRow}>
              <View style={styles.tagBadge}><Text style={styles.tagText}>{item.tag}</Text></View>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.summary}>{item.summary}</Text>
            <View style={styles.footer}>
              <Text style={styles.source}>{item.source}</Text>
              <Text style={styles.link}>Read more →</Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 26, fontWeight: 'bold', color: '#f8fafc', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#64748b', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, marginBottom: 14, borderLeftWidth: 3, borderLeftColor: '#f59e0b' },
  tagRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tagBadge: { backgroundColor: '#292210', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  tagText: { color: '#f59e0b', fontSize: 11, fontWeight: '700' },
  time: { color: '#64748b', fontSize: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#f1f5f9', marginBottom: 8, lineHeight: 22 },
  summary: { fontSize: 13, color: '#94a3b8', lineHeight: 20, marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  source: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  link: { fontSize: 12, color: '#38bdf8', fontWeight: '600' },
});

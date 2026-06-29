import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

const news = [
  {
    title: 'KLCI Closes Higher as Tech Stocks Lead Gains',
    summary: 'The KLCI rose 0.4% on Tuesday, led by gains in technology and semiconductor stocks amid strong foreign buying. Trading volume hit RM2.5 billion, its highest in two weeks.',
    source: 'The Edge Malaysia',
    time: '2h ago',
    url: 'https://theedgemalaysia.com',
    tag: 'Market Update'
  },
  {
    title: 'Foreign Funds Flow Back Into Bursa After Regional Rebound',
    summary: 'After weeks of net outflows, foreign investors turned net buyers in Bursa Malaysia, picking up RM340 million worth of shares. Technology and utility counters were the main beneficiaries.',
    source: 'The Star Business',
    time: '4h ago',
    url: 'https://thestar.com.my/business',
    tag: 'Fund Flow'
  },
  {
    title: 'Ringgit Strengthens to 4.42 Against USD, Boosting Export Stocks',
    summary: 'The Malaysian Ringgit appreciated against the greenback following positive trade balance data. Glove makers and palm oil exporters saw mixed reactions as a stronger MYR compresses export earnings.',
    source: 'Bernama',
    time: '5h ago',
    url: 'https://bernama.com',
    tag: 'Forex'
  },
];

export default function BursaScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Bursa Malaysia</Text>
        <Text style={styles.subtitle}>KLCI · Tech Sector · Today's News</Text>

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
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, marginBottom: 14, borderLeftWidth: 3, borderLeftColor: '#10b981' },
  tagRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tagBadge: { backgroundColor: '#0d2d22', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  tagText: { color: '#10b981', fontSize: 11, fontWeight: '700' },
  time: { color: '#64748b', fontSize: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#f1f5f9', marginBottom: 8, lineHeight: 22 },
  summary: { fontSize: 13, color: '#94a3b8', lineHeight: 20, marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  source: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  link: { fontSize: 12, color: '#38bdf8', fontWeight: '600' },
});

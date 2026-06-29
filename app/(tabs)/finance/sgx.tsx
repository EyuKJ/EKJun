import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

const news = [
  {
    title: 'STI Slips 0.3% as Banking Shares Weigh on Index',
    summary: 'Singapore\'s Straits Times Index edged lower as DBS and UOB fell on profit-taking. However, REIT counters provided a buffer, with CapitaLand Integrated Commercial Trust and Mapletree Pan Asia gaining.',
    source: 'The Straits Times',
    time: '1h ago',
    url: 'https://www.straitstimes.com/business',
    tag: 'Index'
  },
  {
    title: 'New REIT Listings on SGX Draw Strong Investor Demand',
    summary: 'Two new REITs made their debut on SGX this month, collectively raising SGD 800 million. Both are focused on data center infrastructure, reflecting investor appetite for AI-related real estate assets.',
    source: 'Business Times SG',
    time: '3h ago',
    url: 'https://www.businesstimes.com.sg',
    tag: 'REITs'
  },
  {
    title: 'SGX Volumes Surge on Options Expiry; Volatility Expected',
    summary: 'Monthly options expiry on SGX led to heightened volatility and elevated volumes. Traders are closely watching the Fed\'s next move before committing to long positions in Singapore equities.',
    source: 'DBS Insights',
    time: '6h ago',
    url: 'https://www.dbs.com.sg/personal/landing/dbs-insights',
    tag: 'Trading'
  },
];

export default function SGXScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>SGX Singapore</Text>
        <Text style={styles.subtitle}>STI · REITs · Today's News</Text>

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
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, marginBottom: 14, borderLeftWidth: 3, borderLeftColor: '#6366f1' },
  tagRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tagBadge: { backgroundColor: '#1e1b4b', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  tagText: { color: '#818cf8', fontSize: 11, fontWeight: '700' },
  time: { color: '#64748b', fontSize: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#f1f5f9', marginBottom: 8, lineHeight: 22 },
  summary: { fontSize: 13, color: '#94a3b8', lineHeight: 20, marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  source: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  link: { fontSize: 12, color: '#38bdf8', fontWeight: '600' },
});

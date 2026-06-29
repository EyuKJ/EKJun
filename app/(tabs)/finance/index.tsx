import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

const markets = [
  { title: 'Bursa Malaysia', path: '/(tabs)/finance/bursa', desc: 'KLCI, Tech Sector, REITs', color: '#10b981', emoji: '🇲🇾' },
  { title: 'SGX Singapore', path: '/(tabs)/finance/sgx', desc: 'STI Index, S-REITs, Banks', color: '#6366f1', emoji: '🇸🇬' },
  { title: 'US Markets', path: '/(tabs)/finance/us', desc: 'S&P 500, Nasdaq, Tech Giants', color: '#f59e0b', emoji: '🇺🇸' },
];

export default function FinanceIndex() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Financial Markets</Text>
        <Text style={styles.subtitle}>Tap a market to view today's news</Text>
        {markets.map((m, i) => (
          <TouchableOpacity key={i} style={[styles.card, { borderLeftColor: m.color }]} onPress={() => router.push(m.path as any)}>
            <View style={styles.cardRow}>
              <Text style={styles.emoji}>{m.emoji}</Text>
              <View style={styles.cardText}>
                <Text style={[styles.cardTitle, { color: m.color }]}>{m.title}</Text>
                <Text style={styles.cardDesc}>{m.desc}</Text>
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
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 10, marginBottom: 12, borderLeftWidth: 4 },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  emoji: { fontSize: 28, marginRight: 14 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  cardDesc: { color: '#94a3b8', fontSize: 13 },
  arrow: { color: '#64748b', fontSize: 22 },
});

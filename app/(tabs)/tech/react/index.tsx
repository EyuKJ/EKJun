import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

export default function ReactIndex() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <Text style={styles.header}>React Ecosystem</Text>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/react/native')}>
        <Text style={styles.cardTitle}>React Native</Text>
        <Text style={styles.cardDesc}>Expo, Animations, Performance</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/react/web')}>
        <Text style={styles.cardTitle}>React Web</Text>
        <Text style={styles.cardDesc}>Next.js, Server Components, SSR</Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 16 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#38bdf8', marginBottom: 4 },
  cardDesc: { color: '#94a3b8' },
});

import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

export default function MobileIndex() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <Text style={styles.header}>Native Mobile</Text>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/mobile/android')}>
        <Text style={styles.cardTitle}>Android</Text>
        <Text style={styles.cardDesc}>Java & Kotlin</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/mobile/ios')}>
        <Text style={styles.cardTitle}>iOS</Text>
        <Text style={styles.cardDesc}>Objective-C & Swift</Text>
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

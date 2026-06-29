import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

export default function MenuScreen() {
  const router = useRouter();

  const handleLogout = () => {
    // Navigate back to login
    router.replace('/');
  };

  return (
    <ScreenWrapper>
      <Text style={styles.header}>Settings</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile</Text>
        <Text style={styles.cardDesc}>User: EKJun</Text>
      </View>

      <TouchableOpacity style={[styles.card, styles.logoutBtn]} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 16 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#38bdf8', marginBottom: 4 },
  cardDesc: { color: '#94a3b8' },
  logoutBtn: { backgroundColor: '#7f1d1d', marginTop: 24, alignItems: 'center' },
  logoutText: { color: '#fca5a5', fontWeight: 'bold', fontSize: 16 },
});

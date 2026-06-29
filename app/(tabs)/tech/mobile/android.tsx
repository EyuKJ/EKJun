import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

export default function AndroidScreen() {
  return (
    <ScreenWrapper>
      <View style={styles.newsCard}>
        <Text style={styles.newsDate}>Today's Learning</Text>
        <Text style={styles.newsTitle}>Jetpack Compose</Text>
        <Text style={styles.newsContent}>
          Jetpack Compose is Android’s modern toolkit for building native UI. It simplifies and accelerates UI development on Android with less code, powerful tools, and intuitive Kotlin APIs. It shifts away from XML layouts to a fully declarative UI approach.
        </Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  newsCard: { backgroundColor: '#1e293b', padding: 16, borderRadius: 8 },
  newsDate: { color: '#fbbf24', fontSize: 12, fontWeight: 'bold', marginBottom: 8 },
  newsTitle: { color: '#f8fafc', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  newsContent: { color: '#cbd5e1', fontSize: 16, lineHeight: 24 },
});

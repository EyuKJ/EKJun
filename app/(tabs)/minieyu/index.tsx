import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../../components/ScreenWrapper';

export default function MiniEyuScreen() {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.icon}>🤖</Text>
        <Text style={styles.title}>MiniEyu Chatbot</Text>
        <Text style={styles.subtitle}>Coming Soon</Text>
        <Text style={styles.desc}>
          This space is reserved for your personal AI assistant. 
          Soon, you'll be able to chat with local LLMs or Gemini APIs right here to fetch market data and tech news.
        </Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, marginTop: 100 },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 8 },
  subtitle: { fontSize: 18, color: '#fbbf24', marginBottom: 16, fontWeight: 'bold' },
  desc: { color: '#94a3b8', textAlign: 'center', lineHeight: 24 },
});

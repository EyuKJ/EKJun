import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

export default function AIIndex() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <Text style={styles.header}>Artificial Intelligence</Text>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/ai/llm')}>
        <Text style={styles.cardTitle}>LLM</Text>
        <Text style={styles.cardDesc}>Large Language Models: GPT-4, Gemini, Llama 3</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/tech/ai/agent')}>
        <Text style={styles.cardTitle}>Agents</Text>
        <Text style={styles.cardDesc}>Autonomous AI agents, ReAct, Tool use</Text>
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

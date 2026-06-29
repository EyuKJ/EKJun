import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

const levels = [
  {
    level: 'Beginner',
    color: '#22c55e',
    icon: '🌱',
    tagline: 'Curious about AI automation',
    topics: ['What are AI Agents?', 'ReAct Pattern', 'Tool Calling Basics', 'LangChain Intro'],
    content: [
      { title: 'What are AI Agents?', body: 'An AI Agent is an LLM that can take actions. Instead of just generating text, it can decide to use tools (like search, calculators, code execution) and repeat a think-act-observe loop until a goal is complete. Think of it as an LLM with hands.' },
      { title: 'ReAct Pattern', body: 'ReAct (Reasoning + Acting) is a prompting framework where the model interleaves reasoning steps ("I need to find the current stock price") with action steps ("Search: AAPL stock price"). This creates a traceable chain of thought plus action.' },
    ]
  },
  {
    level: 'Intermediate',
    color: '#f59e0b',
    icon: '⚡',
    tagline: 'Ready to build your first agent',
    topics: ['LangChain / LlamaIndex', 'Memory Systems (short & long-term)', 'AutoGen Multi-Agent', 'Tool & API Integration'],
    content: [
      { title: 'LangChain Agents', body: 'LangChain provides Agent executors that wrap an LLM with a set of tools. You define tools as Python functions with docstrings, and the agent decides which tool to call based on the user query. LCEL (LangChain Expression Language) makes composing chains very expressive.' },
      { title: 'Memory Systems', body: 'Agents need memory to be useful across turns. Short-term memory is the conversation history in the context window. Long-term memory uses vector databases to store and retrieve past interactions or facts. Combine both for powerful persistent agents.' },
    ]
  },
  {
    level: 'Advanced',
    color: '#f43f5e',
    icon: '🔥',
    tagline: 'Building production-grade agent systems',
    topics: ['Multi-Agent Orchestration', 'Custom Tool Development', 'Agent Evaluation & Safety', 'Self-Improving Agents'],
    content: [
      { title: 'Multi-Agent Orchestration', body: 'Complex tasks benefit from specialized agents working together. A supervisor agent breaks down a task and delegates to specialist agents (researcher, coder, critic). Frameworks like AutoGen, CrewAI, and LangGraph provide graph-based orchestration with cycles and state.' },
      { title: 'Agent Evaluation', body: 'Evaluating agents is hard because outputs are non-deterministic. Use LLM-as-judge for qualitative checks, trajectory analysis to verify the agent took the right steps, and tool-use accuracy metrics. Always define a golden dataset of expected behaviors.' },
    ]
  },
];

export default function AgentScreen() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Agents</Text>
        <Text style={styles.subtitle}>Autonomous AI Agents</Text>

        {levels.map((lvl, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, { borderLeftColor: lvl.color }]}
            onPress={() => router.push({ pathname: '/(tabs)/tech/level-detail' as any, params: { level: lvl.level, topic: 'Agents', data: JSON.stringify(lvl) } })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.icon}>{lvl.icon}</Text>
              <View style={styles.cardHeaderText}>
                <Text style={[styles.levelTitle, { color: lvl.color }]}>{lvl.level}</Text>
                <Text style={styles.tagline}>{lvl.tagline}</Text>
              </View>
            </View>
            <View style={styles.topicsContainer}>
              {lvl.topics.map((t, j) => (
                <View key={j} style={styles.topicRow}>
                  <Text style={[styles.dot, { color: lvl.color }]}>›</Text>
                  <Text style={styles.topicText}>{t}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 28, fontWeight: 'bold', color: '#f8fafc', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#94a3b8', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 10, marginBottom: 16, borderLeftWidth: 4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 28, marginRight: 12 },
  cardHeaderText: { flex: 1 },
  levelTitle: { fontSize: 20, fontWeight: '700', marginBottom: 2 },
  tagline: { color: '#64748b', fontSize: 13 },
  topicsContainer: { marginLeft: 4 },
  topicRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  dot: { fontSize: 18, marginRight: 8 },
  topicText: { color: '#cbd5e1', fontSize: 14 },
});

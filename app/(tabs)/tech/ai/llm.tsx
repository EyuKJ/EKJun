import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

const levels = [
  {
    level: 'Beginner',
    color: '#22c55e',
    icon: '🌱',
    tagline: 'No prior ML experience needed',
    topics: ['What is an LLM?', 'Tokens & Context Windows', 'Prompt Engineering Basics', 'Using ChatGPT / Gemini API'],
    content: [
      { title: 'What is an LLM?', body: 'A Large Language Model (LLM) is a type of AI model trained on massive amounts of text data. It learns to predict the next word in a sequence, and through this, develops an ability to generate coherent, contextually relevant text. Examples include GPT-4, Gemini, and Llama 3.' },
      { title: 'Prompt Engineering Basics', body: 'Prompting is how you communicate with an LLM. A good prompt is clear, specific, and provides context. Try: "You are a helpful assistant. Explain transformers in simple terms for a beginner." The more context you give, the better the output.' },
    ]
  },
  {
    level: 'Intermediate',
    color: '#f59e0b',
    icon: '⚡',
    tagline: 'Comfortable with Python & basics',
    topics: ['Fine-tuning with LoRA/QLoRA', 'Embeddings & Vector Databases', 'RAG (Retrieval-Augmented Generation)', 'Hugging Face Transformers'],
    content: [
      { title: 'Fine-tuning with LoRA', body: 'LoRA (Low-Rank Adaptation) lets you fine-tune a large model efficiently by only training a small number of parameters. Instead of updating all billions of weights, you inject small trainable matrices. This makes fine-tuning possible on consumer GPUs.' },
      { title: 'RAG Systems', body: 'RAG combines a retrieval step with generation. You store your documents as vector embeddings in a database (like Pinecone or ChromaDB). When a user asks a question, you retrieve the most relevant chunks and inject them into the prompt, giving the LLM accurate, up-to-date context.' },
    ]
  },
  {
    level: 'Advanced',
    color: '#f43f5e',
    icon: '🔥',
    tagline: 'Deep ML knowledge required',
    topics: ['Pre-training from Scratch', 'Mixture of Experts (MoE)', 'RLHF & Constitutional AI', 'Custom Model Architectures'],
    content: [
      { title: 'Pre-training from Scratch', body: 'Pre-training an LLM involves training a transformer model on a massive corpus (trillions of tokens) using self-supervised learning (next-token prediction or masked language modeling). This requires distributed training across hundreds/thousands of GPUs, and frameworks like Megatron-LM or DeepSpeed.' },
      { title: 'RLHF', body: 'Reinforcement Learning from Human Feedback aligns a model to human preferences. First, a reward model is trained on human comparisons. Then, the LLM is fine-tuned using PPO (Proximal Policy Optimization) to maximize the reward signal, making the model more helpful and safe.' },
    ]
  },
];

export default function LLMScreen() {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>LLM</Text>
        <Text style={styles.subtitle}>Large Language Models</Text>

        {levels.map((lvl, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, { borderLeftColor: lvl.color }]}
            onPress={() => router.push({ pathname: '/(tabs)/tech/level-detail' as any, params: { level: lvl.level, topic: 'LLM', data: JSON.stringify(lvl) } })}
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

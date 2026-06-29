import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

interface Props {
  children: React.ReactNode;
  scrollable?: boolean;
}

export function ScreenWrapper({ children, scrollable = true }: Props) {
  if (scrollable) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {children}
      </ScrollView>
    );
  }

  return (
    <View style={[styles.container, styles.content]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 16,
  },
});

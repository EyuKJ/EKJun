import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../../../components/ScreenWrapper';

export default function IOSScreen() {
  return (
    <ScreenWrapper>
      <View style={styles.newsCard}>
        <Text style={styles.newsDate}>Today's Learning</Text>
        <Text style={styles.newsTitle}>SwiftUI vs UIKit</Text>
        <Text style={styles.newsContent}>
          While UIKit has been the foundation of iOS development for over a decade, SwiftUI is Apple's declarative UI framework. SwiftUI allows you to write less code and easily adapt to different Apple platforms (macOS, watchOS, iOS). However, many enterprise apps still rely on UIKit for complex custom views.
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

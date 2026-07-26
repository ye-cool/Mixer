import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HealthWarning({ abv }: { abv: number }) {
  if (abv <= 0.5) return null;
  return (
    <View style={styles.bar}>
      <Text style={styles.text}>⚠️ 孕期及服药期间请避免饮酒</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: '#2A1A1E', padding: 8, marginHorizontal: 16, borderRadius: 8, marginBottom: 4 },
  text: { fontSize: 12, color: '#FBBF24', textAlign: 'center' },
});

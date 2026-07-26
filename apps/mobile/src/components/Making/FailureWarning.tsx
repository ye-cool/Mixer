import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  failurePoints: string | null;
}

export default function FailureWarning({ failurePoints }: Props) {
  const [expanded, setExpanded] = useState(false);
  if (!failurePoints) return null;

  return (
    <TouchableOpacity style={styles.container} onPress={() => setExpanded(!expanded)}>
      <Text style={styles.icon}>⚠️</Text>
      <View style={styles.content}>
        <Text style={styles.title}>常见失败点</Text>
        {expanded && <Text style={styles.text}>{failurePoints}</Text>}
      </View>
      <Text style={styles.arrow}>{expanded ? '▲' : '▼'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#2A1A1E',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#3A2A2E',
  },
  icon: { fontSize: 18, marginRight: 10 },
  content: { flex: 1 },
  title: { fontSize: 14, color: '#FBBF24', fontWeight: '600' },
  text: { fontSize: 13, color: '#DDD', marginTop: 6, lineHeight: 18 },
  arrow: { fontSize: 12, color: '#555', paddingTop: 2 },
});

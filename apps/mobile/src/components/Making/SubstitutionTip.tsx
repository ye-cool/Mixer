import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  equipmentNeeded: string[];
  substitute: string | null;
}

export default function SubstitutionTip({ equipmentNeeded, substitute }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (!substitute && equipmentNeeded.length === 0) return null;

  return (
    <TouchableOpacity style={styles.container} onPress={() => setExpanded(!expanded)}>
      <Text style={styles.icon}>💡</Text>
      <View style={styles.content}>
        <Text style={styles.title}>器具替代提示</Text>
        {expanded && (
          <View style={styles.detail}>
            {equipmentNeeded.length > 0 && (
              <Text style={styles.need}>需要：{equipmentNeeded.join(', ')}</Text>
            )}
            {substitute && (
              <Text style={styles.sub}>{substitute}</Text>
            )}
          </View>
        )}
      </View>
      <Text style={styles.arrow}>{expanded ? '▲' : '▼'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1A2A1E',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2A3A2E',
  },
  icon: { fontSize: 18, marginRight: 10 },
  content: { flex: 1 },
  title: { fontSize: 14, color: '#4ADE80', fontWeight: '600' },
  detail: { marginTop: 6 },
  need: { fontSize: 13, color: '#8A8A9A', marginBottom: 2 },
  sub: { fontSize: 13, color: '#4ADE80' },
  arrow: { fontSize: 12, color: '#555', paddingTop: 2 },
});

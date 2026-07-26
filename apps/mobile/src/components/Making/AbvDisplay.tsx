import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  abv: number;
  standardDrinks: number;
}

export default function AbvDisplay({ abv, standardDrinks }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <Text style={styles.label}>ABV</Text>
        <Text style={styles.value}>{abv}%</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text style={styles.label}>标准杯</Text>
        <Text style={styles.value}>{standardDrinks}</Text>
      </View>
      {abv > 0.5 && (
        <View style={styles.warningTag}>
          <Text style={styles.warningText}>含酒精</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  item: { flex: 1, alignItems: 'center' },
  label: { fontSize: 12, color: '#8A8A9A', marginBottom: 4 },
  value: { fontSize: 28, fontWeight: '700', color: '#FFF' },
  divider: { width: 1, height: 40, backgroundColor: '#2A2A3E' },
  warningTag: {
    position: 'absolute',
    top: -8,
    right: 12,
    backgroundColor: '#E94560',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  warningText: { fontSize: 10, color: '#FFF', fontWeight: '600' },
});

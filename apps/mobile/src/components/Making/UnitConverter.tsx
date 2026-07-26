import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  unitSystem: 'metric' | 'imperial';
  onToggle: () => void;
}

export default function UnitConverter({ unitSystem, onToggle }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onToggle}>
      <Text style={styles.icon}>📐</Text>
      <Text style={styles.label}>
        {unitSystem === 'metric' ? 'ml (公制)' : 'oz (英制)'}
      </Text>
      <View style={styles.switch}>
        <Text style={styles.switchText}>切换</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 10,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  icon: { fontSize: 18, marginRight: 8 },
  label: { fontSize: 14, color: '#8A8A9A', flex: 1 },
  switch: {
    backgroundColor: '#E94560',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  switchText: { fontSize: 12, color: '#FFF', fontWeight: '600' },
});

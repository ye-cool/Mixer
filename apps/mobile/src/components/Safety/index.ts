import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props { abv: number; allergens?: string[] }

export default function AlcoholWarning({ abv, allergens }: Props) {
  if (abv <= 0.5) return null;
  return (
    <View style={styles.bar}>
      <Text style={styles.text}>🍷 适量饮酒，享受健康生活</Text>
      {allergens?.length > 0 && (
        <Text style={styles.allergen}>⚠ 含过敏原：{allergens.join('、')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: '#1A1A2E', padding: 10, marginHorizontal: 16, borderRadius: 8, marginVertical: 4, borderWidth: 1, borderColor: '#2A2A3E' },
  text: { fontSize: 13, color: '#8A8A9A', textAlign: 'center' },
  allergen: { fontSize: 12, color: '#FBBF24', textAlign: 'center', marginTop: 4 },
});

// Re-exported components
export { default as DuiReminder } from './DuiReminder';
export { default as HealthWarning } from './HealthWarning';
export { default as AllergenBadge } from './AllergenBadge';

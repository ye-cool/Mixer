import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AllergenBadge({ allergenTags }: { allergenTags: string[] }) {
  if (!allergenTags?.length) return null;
  return (
    <View style={styles.row}>
      {allergenTags.map((tag) => (
        <View key={tag} style={styles.badge}>
          <Text style={styles.text}>⚠ {tag}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  badge: { backgroundColor: '#2A2A1E', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: '#FBBF24' },
  text: { fontSize: 12, color: '#FBBF24' },
});

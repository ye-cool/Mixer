import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import type { RecipeSummary } from '../../services/recipeApi';

interface Props {
  recipe: RecipeSummary;
  onPress: (id: string) => void;
}

const DIFFICULTY_LABELS: Record<string, string> = {
  easy: '简单',
  medium: '中等',
  hard: '困难',
};
const DIFFICULTY_COLORS: Record<string, string> = {
  easy: '#4ADE80',
  medium: '#FBBF24',
  hard: '#EF4444',
};

export default function RecipeCard({ recipe, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(recipe.id)} activeOpacity={0.8}>
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageIcon}>🍸</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{recipe.name}</Text>
        <View style={styles.meta}>
          <Text style={[styles.difficulty, { color: DIFFICULTY_COLORS[recipe.difficulty] || '#999' }]}>
            {DIFFICULTY_LABELS[recipe.difficulty] || recipe.difficulty}
          </Text>
          <Text style={styles.stat}>⭐ {recipe.avgRating || '-'}</Text>
          <Text style={styles.stat}>🍸 {recipe.makeCount || 0}</Text>
        </View>
        {recipe.tasteProfile?.length > 0 && (
          <View style={styles.tags}>
            {recipe.tasteProfile.map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    backgroundColor: '#0F0F23',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    fontSize: 32,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  meta: {
    flexDirection: 'row',
    gap: 12,
  },
  difficulty: {
    fontSize: 13,
    fontWeight: '500',
  },
  stat: {
    fontSize: 13,
    color: '#8A8A9A',
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#0F0F23',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: {
    fontSize: 11,
    color: '#8A8A9A',
  },
});

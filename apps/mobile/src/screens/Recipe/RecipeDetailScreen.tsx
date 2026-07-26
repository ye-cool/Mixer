import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { fetchRecipeDetail, RecipeFullDetail } from '../../services/recipeApi';

export default function RecipeDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { id } = route.params;
  const [detail, setDetail] = useState<RecipeFullDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchRecipeDetail(id);
        setDetail(data);
      } catch {
        // 加载失败
      }
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={styles.loader} color="#E94560" size="large" />
      </SafeAreaView>
    );
  }

  if (!detail) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>配方加载失败</Text>
      </SafeAreaView>
    );
  }

  const { recipe, ingredients, steps } = detail;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* 头部 */}
        <View style={styles.header}>
          <Text style={styles.icon}>🍸</Text>
          <Text style={styles.name}>{recipe.name}</Text>
          {recipe.description && <Text style={styles.desc}>{recipe.description}</Text>}
          <View style={styles.metaRow}>
            <Text style={styles.meta}>难度: {recipe.difficulty}</Text>
            <Text style={styles.meta}>⭐ {recipe.avgRating || '-'}</Text>
            <Text style={styles.meta}>🍸 {recipe.makeCount} 人做过</Text>
          </View>
        </View>

        {/* 配料 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>配料</Text>
          {ingredients.map((ing) => (
            <View key={ing.id} style={styles.ingredientRow}>
              <Text style={styles.ingName}>
                {ing.name}
                {ing.isOptional && <Text style={styles.optional}> (可选)</Text>}
                {ing.allergenTags?.length > 0 && (
                  <Text style={styles.allergen}> ⚠{ing.allergenTags.join(',')}</Text>
                )}
              </Text>
              <Text style={styles.ingAmount}>
                {ing.amountMl}{ing.unit}
                {ing.abvPercent != null && ` ${ing.abvPercent}%`}
              </Text>
            </View>
          ))}
        </View>

        {/* 制作步骤 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>制作步骤</Text>
          {steps.map((step) => (
            <View key={step.id} style={styles.stepCard}>
              <View style={styles.stepHeader}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>{step.stepNumber}</Text>
                </View>
                {step.durationSeconds != null && (
                  <Text style={styles.timer}>⏱ {step.durationSeconds}s</Text>
                )}
              </View>
              <Text style={styles.instruction}>{step.instruction}</Text>
              {step.equipmentNeeded?.length > 0 && (
                <Text style={styles.equipment}>🔧 {step.equipmentNeeded.join(', ')}</Text>
              )}
              {step.equipmentSubstitute && (
                <Text style={styles.substitute}>💡 {step.equipmentSubstitute}</Text>
              )}
              {step.failurePoints && (
                <Text style={styles.failure}>⚠️ {step.failurePoints}</Text>
              )}
            </View>
          ))}
        </View>

        {/* 底部操作栏 */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.makeButton}
            onPress={() => navigation.navigate('Making', { id: recipe.id, name: recipe.name })}
          >
            <Text style={styles.makeButtonText}>🍸 开始制作</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  loader: { marginTop: 100 },
  error: { textAlign: 'center', marginTop: 100, color: '#8A8A9A', fontSize: 16 },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
  header: { padding: 24, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1A1A2E' },
  icon: { fontSize: 48, marginBottom: 12 },
  name: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  desc: { fontSize: 15, color: '#8A8A9A', textAlign: 'center', lineHeight: 22 },
  metaRow: { flexDirection: 'row', gap: 16, marginTop: 12 },
  meta: { fontSize: 13, color: '#666' },
  section: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1A1A2E' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#E94560', marginBottom: 16 },
  ingredientRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#1A1A2E' },
  ingName: { fontSize: 15, color: '#DDD', flex: 1 },
  optional: { color: '#666', fontSize: 13 },
  allergen: { color: '#FBBF24', fontSize: 13 },
  ingAmount: { fontSize: 15, color: '#8A8A9A', fontWeight: '500' },
  stepCard: { backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16, marginBottom: 12 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 12 },
  stepBadge: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E94560', justifyContent: 'center', alignItems: 'center' },
  stepBadgeText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  timer: { fontSize: 13, color: '#4ADE80' },
  instruction: { fontSize: 15, color: '#DDD', lineHeight: 22 },
  equipment: { fontSize: 13, color: '#888', marginTop: 6 },
  substitute: { fontSize: 13, color: '#4ADE80', marginTop: 4 },
  failure: { fontSize: 13, color: '#FBBF24', marginTop: 4 },
  makeButton: { backgroundColor: '#E94560', margin: 20, borderRadius: 16, padding: 18, alignItems: 'center' },
  makeButtonText: { color: '#FFF', fontSize: 20, fontWeight: '700' },
});

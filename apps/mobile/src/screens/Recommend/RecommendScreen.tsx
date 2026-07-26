import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../hooks/useAuth';
import RecipeCard from '../../components/Recipe/RecipeCard';
import type { RecipeSummary } from '../../services/recipeApi';

const API_BASE = 'http://localhost:3000/api/v1';

const TASTE_OPTIONS = [
  { key: 'sour', label: '酸', emoji: '🍋' },
  { key: 'sweet', label: '甜', emoji: '🍯' },
  { key: 'bitter', label: '苦', emoji: '☕' },
];

const FEEL_OPTIONS = [
  { key: 'light', label: '清爽' },
  { key: 'medium', label: '适中' },
  { key: 'strong', label: '浓烈' },
];

const ABV_OPTIONS = [
  { key: 'low', label: '低度' },
  { key: 'medium', label: '中度' },
  { key: 'high', label: '高度' },
];

const SCENE_OPTIONS = [
  { key: 'party', label: '🎉 派对' },
  { key: 'date', label: '💕 约会' },
  { key: 'solo', label: '🧘 独酌' },
  { key: 'summer_cool', label: '❄️ 解暑' },
  { key: 'winter_warm', label: '🔥 暖身' },
];

export default function RecommendScreen() {
  const { accessToken } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [tastes, setTastes] = useState<string[]>([]);
  const [alcoholFeel, setAlcoholFeel] = useState<string | null>(null);
  const [abvRange, setAbvRange] = useState<string | null>(null);
  const [scene, setScene] = useState<string | null>(null);

  const toggleTaste = (t: string) => {
    setTastes((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
  };

  const search = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const filters: Record<string, any> = {};
      if (tastes.length) filters.tastes = tastes;
      if (alcoholFeel) filters.alcoholFeel = alcoholFeel;
      if (abvRange) filters.abvRange = abvRange;
      if (scene) filters.scene = scene;
      const res = await fetch(`${API_BASE}/recommend/filter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify(filters),
      });
      const data = await res.json();
      if (data.status === 'ok') setRecipes(data.data);
    } catch {}
    setLoading(false);
  }, [accessToken, tastes, alcoholFeel, abvRange, scene]);

  const activeCount = (tastes.length > 0 ? 1 : 0) + (alcoholFeel ? 1 : 0) + (abvRange ? 1 : 0) + (scene ? 1 : 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 筛选面板 */}
      <ScrollView style={styles.filterPanel} contentContainerStyle={{ paddingBottom: 16 }}>
        {/* 口味 */}
        <Text style={styles.filterLabel}>口味</Text>
        <View style={styles.chipRow}>
          {TASTE_OPTIONS.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[styles.chip, tastes.includes(t.key) && styles.chipActive]}
              onPress={() => toggleTaste(t.key)}
            >
              <Text style={[styles.chipText, tastes.includes(t.key) && styles.chipTextActive]}>
                {t.emoji} {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 酒感 */}
        <Text style={styles.filterLabel}>酒感</Text>
        <View style={styles.chipRow}>
          {FEEL_OPTIONS.map((f) => (
            <TouchableOpacity
              key={f.key}
              style={[styles.chip, alcoholFeel === f.key && styles.chipActive]}
              onPress={() => setAlcoholFeel(alcoholFeel === f.key ? null : f.key)}
            >
              <Text style={[styles.chipText, alcoholFeel === f.key && styles.chipTextActive]}>{f.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 度数 */}
        <Text style={styles.filterLabel}>度数</Text>
        <View style={styles.chipRow}>
          {ABV_OPTIONS.map((a) => (
            <TouchableOpacity
              key={a.key}
              style={[styles.chip, abvRange === a.key && styles.chipActive]}
              onPress={() => setAbvRange(abvRange === a.key ? null : a.key)}
            >
              <Text style={[styles.chipText, abvRange === a.key && styles.chipTextActive]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 场景 */}
        <Text style={styles.filterLabel}>场景</Text>
        <View style={styles.chipRow}>
          {SCENE_OPTIONS.map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[styles.chip, scene === s.key && styles.chipActive]}
              onPress={() => setScene(scene === s.key ? null : s.key)}
            >
              <Text style={[styles.chipText, scene === s.key && styles.chipTextActive]}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 搜索按钮 */}
        <TouchableOpacity style={styles.searchBtn} onPress={search}>
          <Text style={styles.searchBtnText}>
            {activeCount > 0 ? `筛选推荐 (${activeCount} 项条件)` : '查看全部推荐'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 结果列表 */}
      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} color="#E94560" size="large" />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RecipeCard recipe={item} onPress={(id) => navigation.navigate('RecipeDetail', { id })} />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {activeCount > 0 ? '没有匹配的配方，试试放宽条件' : '点击「查看全部推荐」浏览配方'}
            </Text>
          }
          contentContainerStyle={recipes.length === 0 ? { flex: 1, justifyContent: 'center' } : { paddingBottom: 16 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  filterPanel: { padding: 16, backgroundColor: '#1A1A2E', borderBottomWidth: 1, borderBottomColor: '#2A2A3E' },
  filterLabel: { fontSize: 14, color: '#E94560', fontWeight: '600', marginTop: 12, marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#0F0F23', borderWidth: 1, borderColor: '#2A2A3E',
  },
  chipActive: { backgroundColor: '#E94560', borderColor: '#E94560' },
  chipText: { fontSize: 14, color: '#8A8A9A' },
  chipTextActive: { color: '#FFF', fontWeight: '600' },
  searchBtn: {
    backgroundColor: '#E94560', borderRadius: 12, padding: 16,
    alignItems: 'center', marginTop: 20,
  },
  searchBtnText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
  empty: { textAlign: 'center', color: '#555', fontSize: 15, padding: 40 },
});

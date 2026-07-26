import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import RecipeCard from '../../components/Recipe/RecipeCard';
import { fetchRecipes, searchRecipes, RecipeSummary } from '../../services/recipeApi';

const CATEGORIES = [
  { key: '', label: '全部' },
  { key: 'easy', label: '简单' },
  { key: 'medium', label: '中等' },
  { key: 'hard', label: '进阶' },
];

export default function RecipeListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  const loadRecipes = useCallback(async (pageNum: number, query: string, category: string) => {
    try {
      if (query) {
        const result = await searchRecipes(query, category ? { difficulty: category } : undefined, pageNum);
        return result;
      }
      const result = await fetchRecipes(pageNum);
      return result;
    } catch {
      return { items: [], total: 0 };
    }
  }, []);

  const refresh = useCallback(async () => {
    const result = await loadRecipes(1, searchQuery, activeCategory);
    setRecipes(result.items);
    setTotal(result.total);
    setPage(1);
  }, [searchQuery, activeCategory, loadRecipes]);

  useEffect(() => {
    setLoading(true);
    refresh().finally(() => setLoading(false));
  }, [searchQuery, activeCategory]);

  const handleLoadMore = async () => {
    if (recipes.length >= total) return;
    const nextPage = page + 1;
    const result = await loadRecipes(nextPage, searchQuery, activeCategory);
    setRecipes((prev) => [...prev, ...result.items]);
    setPage(nextPage);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  const handleCardPress = (id: string) => {
    navigation.navigate('RecipeDetail', { id });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="搜索配方或配料..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
      </View>

      <View style={styles.categories}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.catButton, activeCategory === cat.key && styles.catActive]}
            onPress={() => setActiveCategory(cat.key)}
          >
            <Text style={[styles.catText, activeCategory === cat.key && styles.catTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} color="#E94560" size="large" />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RecipeCard recipe={item} onPress={handleCardPress} />}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#E94560" />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>暂无配方，下拉刷新或换个搜索词试试</Text>
          }
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  searchBar: { paddingHorizontal: 16, paddingVertical: 12 },
  searchInput: {
    backgroundColor: '#1A1A2E', borderRadius: 12, padding: 14,
    fontSize: 16, color: '#FFF', borderWidth: 1, borderColor: '#2A2A3E',
  },
  categories: {
    flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, gap: 8,
  },
  catButton: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: '#1A1A2E', borderWidth: 1, borderColor: '#2A2A3E',
  },
  catActive: { backgroundColor: '#E94560', borderColor: '#E94560' },
  catText: { fontSize: 14, color: '#8A8A9A' },
  catTextActive: { color: '#FFF', fontWeight: '600' },
  loader: { marginTop: 60 },
  list: { paddingBottom: 20 },
  empty: { textAlign: 'center', marginTop: 60, color: '#555', fontSize: 16 },
});

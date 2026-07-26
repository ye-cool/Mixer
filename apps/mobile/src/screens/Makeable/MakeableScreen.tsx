import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../hooks/useAuth';
import RecipeCard from '../../components/Recipe/RecipeCard';
import type { RecipeSummary } from '../../services/recipeApi';

const API_BASE = 'http://localhost:3000/api/v1';

interface MakeableData {
  full: RecipeSummary[];
  missingOne: RecipeSummary[];
  missingMulti: RecipeSummary[];
}

interface PurchaseRec {
  ingredientName: string;
  category: string;
  unlockCount: number;
  recipeNames: string[];
}

const TABS = [
  { key: 'full', label: '能做', color: '#4ADE80' },
  { key: 'missingOne', label: '差 1 项', color: '#FBBF24' },
  { key: 'missingMulti', label: '差多项', color: '#8A8A9A' },
];

export default function MakeableScreen() {
  const { accessToken } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [data, setData] = useState<MakeableData | null>(null);
  const [activeTab, setActiveTab] = useState('full');
  const [purchases, setPurchases] = useState<PurchaseRec[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const [makeableRes, purchaseRes] = await Promise.all([
        fetch(`${API_BASE}/makeable`, { headers: { Authorization: `Bearer ${accessToken}` } }),
        fetch(`${API_BASE}/makeable/purchase-recommendations?limit=5`, { headers: { Authorization: `Bearer ${accessToken}` } }),
      ]);
      const m = await makeableRes.json();
      const p = await purchaseRes.json();
      if (m.status === 'ok') setData(m.data);
      if (p.status === 'ok') setPurchases(p.data);
    } catch {}
    setLoading(false);
  }, [accessToken]);

  useEffect(() => { load(); }, [load]);

  const recipes = data ? data[activeTab as keyof MakeableData] : [];

  if (loading) return <ActivityIndicator style={{ marginTop: 80 }} color="#E94560" size="large" />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Tab 切换 */}
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tab, activeTab === t.key && { borderBottomColor: t.color, borderBottomWidth: 2 }]}
            onPress={() => setActiveTab(t.key)}
          >
            <Text style={[styles.tabText, { color: activeTab === t.key ? t.color : '#8A8A9A' }]}>
              {t.label} ({data?.[t.key as keyof MakeableData]?.length || 0})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={(id) => navigation.navigate('RecipeDetail', { id })} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {activeTab === 'full' ? '还没有能做的配方，先去酒柜添加配料吧' :
             activeTab === 'missingOne' ? '没有只差一项的配方' : '配方的配料你还没有，先去添加吧'}
          </Text>
        }
        contentContainerStyle={recipes.length === 0 ? { flex: 1, justifyContent: 'center' } : { paddingBottom: 16 }}
        refreshControl={<RefreshControl refreshing={false} onRefresh={load} tintColor="#E94560" />}
      />

      {/* 购买推荐 */}
      {purchases.length > 0 && (
        <View style={styles.purchaseBar}>
          <Text style={styles.purchaseTitle}>💡 购买推荐</Text>
          <FlatList
            horizontal
            data={purchases}
            keyExtractor={(item) => item.ingredientName}
            renderItem={({ item }) => (
              <View style={styles.purchaseCard}>
                <Text style={styles.purchaseName}>{item.ingredientName}</Text>
                <Text style={styles.purchaseCount}>+{item.unlockCount} 款</Text>
              </View>
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#1A1A2E' },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabText: { fontSize: 15, fontWeight: '600' },
  empty: { textAlign: 'center', color: '#555', fontSize: 15, padding: 40 },
  purchaseBar: { padding: 16, backgroundColor: '#1A1A2E', borderTopWidth: 1, borderTopColor: '#2A2A3E' },
  purchaseTitle: { fontSize: 15, fontWeight: '600', color: '#FBBF24', marginBottom: 10 },
  purchaseCard: {
    backgroundColor: '#0F0F23', borderRadius: 10, padding: 12, marginRight: 10,
    borderWidth: 1, borderColor: '#FBBF24', minWidth: 100,
  },
  purchaseName: { fontSize: 14, color: '#FFF', fontWeight: '500' },
  purchaseCount: { fontSize: 18, color: '#FBBF24', fontWeight: '700', marginTop: 4 },
});

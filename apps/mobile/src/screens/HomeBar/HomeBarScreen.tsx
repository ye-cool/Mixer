import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Alert, RefreshControl, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../hooks/useAuth';
import { fetchHomeBar, updateItemStatus, deleteItem, HomeBarItem } from '../../services/homeBarApi';

const CATEGORY_ICONS: Record<string, string> = {
  base_spirit: '🍾', liqueur: '🥃', mixer: '🧃', garnish: '🌿', other: '📦',
};
const CATEGORY_LABELS: Record<string, string> = {
  base_spirit: '基酒', liqueur: '利口酒', mixer: '混合饮料', garnish: '装饰', other: '其他',
};

export default function HomeBarScreen() {
  const { accessToken } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [items, setItems] = useState<HomeBarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    if (!accessToken) return;
    try {
      const data = await fetchHomeBar(accessToken);
      setItems(data);
    } catch {
      Alert.alert('加载失败', '无法加载酒柜数据');
    }
    setLoading(false);
  }, [accessToken]);

  useFocusEffect(useCallback(() => {
    setLoading(true);
    loadItems();
  }, [loadItems]));

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadItems();
    setRefreshing(false);
  };

  const handleToggleStatus = async (item: HomeBarItem) => {
    if (!accessToken) return;
    const newStatus = item.status === 'available' ? 'used_up' : 'available';
    try {
      await updateItemStatus(accessToken, item.id, newStatus);
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, status: newStatus } : i));
    } catch {
      Alert.alert('操作失败');
    }
  };

  const handleDelete = (item: HomeBarItem) => {
    Alert.alert('删除确认', `确定从酒柜中移除「${item.ingredientName}」？`, [
      { text: '取消', style: 'cancel' },
      {
        text: '删除', style: 'destructive',
        onPress: async () => {
          if (!accessToken) return;
          try {
            await deleteItem(accessToken, item.id);
            setItems((prev) => prev.filter((i) => i.id !== item.id));
          } catch { Alert.alert('删除失败'); }
        },
      },
    ]);
  };

  const filtered = filter ? items.filter((i) => i.category === filter) : items;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={styles.loader} color="#E94560" size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 分类标签 */}
      <View style={styles.filterRow}>
        {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
          <TouchableOpacity
            key={key}
            style={[styles.filterBtn, filter === key && styles.filterActive]}
            onPress={() => setFilter(filter === key ? null : key)}
          >
            <Text style={[styles.filterText, filter === key && styles.filterTextActive]}>
              {CATEGORY_ICONS[key]} {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 酒柜列表 */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#E94560" />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.item, item.status === 'used_up' && styles.itemUsedUp]}
            onLongPress={() => handleDelete(item)}
            onPress={() => handleToggleStatus(item)}
          >
            <Text style={styles.itemIcon}>{CATEGORY_ICONS[item.category] || '📦'}</Text>
            <View style={styles.itemInfo}>
              <Text style={[styles.itemName, item.status === 'used_up' && styles.usedUpText]}>
                {item.ingredientName}
              </Text>
              <Text style={styles.itemMeta}>
                {CATEGORY_LABELS[item.category]} · {item.source === 'scan' ? '扫码添加' : item.source === 'photo' ? '拍照添加' : '搜索添加'}
              </Text>
            </View>
            <View style={[styles.statusBadge, item.status === 'used_up' && styles.usedUpBadge]}>
              <Text style={styles.statusText}>{item.status === 'available' ? '可用' : '用尽'}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🍸</Text>
            <Text style={styles.emptyTitle}>酒柜空空</Text>
            <Text style={styles.emptyHint}>添加你的第一瓶基酒或配料吧</Text>
            <TouchableOpacity
              style={styles.addFirstButton}
              onPress={() => navigation.navigate('AddItem')}
            >
              <Text style={styles.addFirstText}>+ 添加酒品</Text>
            </TouchableOpacity>
          </View>
        }
        contentContainerStyle={items.length === 0 ? styles.emptyContainer : styles.list}
      />

      {/* 添加按钮 */}
      {items.length > 0 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  loader: { marginTop: 100 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 6 },
  filterBtn: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16,
    backgroundColor: '#1A1A2E', borderWidth: 1, borderColor: '#2A2A3E',
  },
  filterActive: { backgroundColor: '#E94560', borderColor: '#E94560' },
  filterText: { fontSize: 13, color: '#8A8A9A' },
  filterTextActive: { color: '#FFF', fontWeight: '600' },
  list: { paddingBottom: 100 },
  emptyContainer: { flex: 1 },
  item: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#1A1A2E',
  },
  itemUsedUp: { opacity: 0.4 },
  itemIcon: { fontSize: 28, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, color: '#FFF', fontWeight: '500' },
  usedUpText: { textDecorationLine: 'line-through' },
  itemMeta: { fontSize: 12, color: '#666', marginTop: 2 },
  statusBadge: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 10, backgroundColor: '#1A3A2E',
  },
  usedUpBadge: { backgroundColor: '#3A1A1E' },
  statusText: { fontSize: 12, color: '#4ADE80' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#FFF', marginBottom: 8 },
  emptyHint: { fontSize: 15, color: '#8A8A9A', marginBottom: 24 },
  addFirstButton: {
    backgroundColor: '#E94560', borderRadius: 12,
    paddingHorizontal: 32, paddingVertical: 14,
  },
  addFirstText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  fab: {
    position: 'absolute', bottom: 24, right: 24,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#E94560', justifyContent: 'center', alignItems: 'center',
    elevation: 8, shadowColor: '#E94560', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 8,
  },
  fabText: { color: '#FFF', fontSize: 28, fontWeight: '300' },
});

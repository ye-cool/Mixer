import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';

const API_BASE = 'http://localhost:3000/api/v1';

export default function ArchiveScreen() {
  const { accessToken } = useAuth();
  const [records, setRecords] = useState<any[]>([]);
  const [stats, setStats] = useState({ madeCount: 0 });
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const [recRes, statsRes] = await Promise.all([
        fetch(`${API_BASE}/records?limit=50`, { headers: { Authorization: `Bearer ${accessToken}` } }),
        fetch(`${API_BASE}/records/stats`, { headers: { Authorization: `Bearer ${accessToken}` } }),
      ]);
      const r = await recRes.json();
      const s = await statsRes.json();
      if (r.status === 'ok') setRecords(r.data.items);
      if (s.status === 'ok') setStats(s.data);
    } catch {}
    setLoading(false);
  }, [accessToken]);

  useFocusEffect(useCallback(() => { setLoading(true); load(); }, [load]));

  if (loading) return <ActivityIndicator style={{ marginTop: 80 }} color="#E94560" size="large" />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 统计 */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{stats.madeCount}</Text>
          <Text style={styles.statLabel}>做过</Text>
        </View>
      </View>

      <FlatList
        data={records}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={false} onRefresh={load} tintColor="#E94560" />}
        renderItem={({ item }) => (
          <View style={styles.record}>
            <View style={styles.recordInfo}>
              <Text style={styles.recordName}>🍸 配方 #{item.recipeId?.slice(0, 8)}</Text>
              <View style={styles.recordMeta}>
                <Text style={styles.recordRating}>{'⭐'.repeat(item.rating)}{item.rating === 0 ? '未评分' : ''}</Text>
                <Text style={styles.recordDate}>{new Date(item.createdAt).toLocaleDateString('zh-CN')}</Text>
              </View>
              {item.notes && <Text style={styles.recordNotes}>{item.notes}</Text>}
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>还没有制作记录，去配方页「开始制作」吧</Text>}
        contentContainerStyle={records.length === 0 ? { flex: 1, justifyContent: 'center' } : { paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  stats: { flexDirection: 'row', padding: 20, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#1A1A2E' },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 40, fontWeight: '700', color: '#E94560' },
  statLabel: { fontSize: 14, color: '#8A8A9A', marginTop: 4 },
  record: {
    flexDirection: 'row', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#1A1A2E',
  },
  recordInfo: { flex: 1 },
  recordName: { fontSize: 16, color: '#FFF', fontWeight: '500' },
  recordMeta: { flexDirection: 'row', gap: 12, marginTop: 6 },
  recordRating: { fontSize: 13, color: '#FBBF24' },
  recordDate: { fontSize: 13, color: '#555' },
  recordNotes: { fontSize: 13, color: '#8A8A9A', marginTop: 6 },
  empty: { textAlign: 'center', color: '#555', fontSize: 15, padding: 40 },
});

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../hooks/useAuth';

const ALLERGEN_OPTIONS = ['鸡蛋', '奶制品', '坚果', '花生', '海鲜', '麸质', '大豆', '亚硫酸盐'];

const API_BASE = 'http://localhost:3000/api/v1';

export default function AllergenSettingsScreen() {
  const { accessToken } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (a: string) => {
    setSelected((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);
  };

  const handleSave = async () => {
    if (!accessToken) return;
    await fetch(`${API_BASE}/user/allergens`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ allergens: selected }),
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>过敏原设置</Text>
        <Text style={styles.subtitle}>选择你的过敏原，浏览配方时会标注提示</Text>
        <View style={styles.chips}>
          {ALLERGEN_OPTIONS.map((a) => (
            <TouchableOpacity
              key={a}
              style={[styles.chip, selected.includes(a) && styles.chipActive]}
              onPress={() => toggle(a)}
            >
              <Text style={[styles.chipText, selected.includes(a) && styles.chipTextActive]}>{a}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>保存</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  content: { padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#8A8A9A', marginBottom: 24 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1A1A2E', borderWidth: 1, borderColor: '#2A2A3E' },
  chipActive: { backgroundColor: '#E94560', borderColor: '#E94560' },
  chipText: { fontSize: 15, color: '#8A8A9A' },
  chipTextActive: { color: '#FFF', fontWeight: '600' },
  saveBtn: { backgroundColor: '#E94560', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 32 },
  saveText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
});

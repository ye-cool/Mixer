import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';

const API_BASE = 'http://localhost:3000/api/v1';

export default function MakeRecordScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { accessToken } = useAuth();
  const { recipeId, recipeName } = route.params || {};

  const [rating, setRating] = useState(0);
  const [substitutionInput, setSubstitutionInput] = useState('');
  const [substitutions, setSubstitutions] = useState<Array<{ original: string; used: string }>>([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddSubstitution = () => {
    const [original, used] = substitutionInput.split('→');
    if (original?.trim() && used?.trim()) {
      setSubstitutions((prev) => [...prev, { original: original.trim(), used: used.trim() }]);
      setSubstitutionInput('');
    } else {
      Alert.alert('格式提示', '请输入：缺少的配料→替代品，如"金酒→伏特加"');
    }
  };

  const handleSubmit = async () => {
    if (!accessToken || !recipeId) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/records`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({ recipeId, rating, substitutions, notes, isPublic: true }),
      });
      const data = await res.json();
      if (data.status === 'ok') {
        Alert.alert('记录成功 🎉', '你的制作记录已保存');
        navigation.goBack();
      }
    } catch {}
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>记录制作</Text>
        <Text style={styles.subtitle}>{recipeName || '配方'}</Text>

        {/* 评分 */}
        <Text style={styles.label}>评分</Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity key={n} onPress={() => setRating(n)}>
              <Text style={[styles.star, n <= rating && styles.starActive]}>
                {n <= rating ? '⭐' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 替代项 */}
        <Text style={styles.label}>替代项</Text>
        <View style={styles.subRow}>
          <TextInput
            style={styles.subInput}
            placeholder='如"金酒→伏特加"'
            placeholderTextColor="#666"
            value={substitutionInput}
            onChangeText={setSubstitutionInput}
          />
          <TouchableOpacity style={styles.subAdd} onPress={handleAddSubstitution}>
            <Text style={styles.subAddText}>添加</Text>
          </TouchableOpacity>
        </View>
        {substitutions.map((s, i) => (
          <View key={i} style={styles.subTag}>
            <Text style={styles.subTagText}>{s.original} → {s.used}</Text>
          </View>
        ))}

        {/* 备注 */}
        <Text style={styles.label}>备注</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="口感、心得、改进建议..."
          placeholderTextColor="#666"
          multiline
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.submitText}>保存记录</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  content: { flex: 1, padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  subtitle: { fontSize: 18, color: '#E94560', marginBottom: 28 },
  label: { fontSize: 16, color: '#CCC', marginTop: 20, marginBottom: 8 },
  stars: { flexDirection: 'row', gap: 8 },
  star: { fontSize: 36, color: '#333' },
  starActive: { color: '#FBBF24' },
  subRow: { flexDirection: 'row', gap: 10 },
  subInput: {
    flex: 1, backgroundColor: '#1A1A2E', borderRadius: 12, padding: 14,
    fontSize: 15, color: '#FFF', borderWidth: 1, borderColor: '#2A2A3E',
  },
  subAdd: {
    backgroundColor: '#E94560', borderRadius: 12,
    paddingHorizontal: 20, justifyContent: 'center',
  },
  subAddText: { color: '#FFF', fontWeight: '600' },
  subTag: {
    backgroundColor: '#1A3A2E', borderRadius: 8, padding: 8, marginTop: 6,
  },
  subTagText: { color: '#4ADE80', fontSize: 14 },
  notesInput: {
    backgroundColor: '#1A1A2E', borderRadius: 12, padding: 14,
    fontSize: 15, color: '#FFF', minHeight: 100, textAlignVertical: 'top',
    borderWidth: 1, borderColor: '#2A2A3E',
  },
  submitBtn: {
    backgroundColor: '#E94560', borderRadius: 16, padding: 18,
    alignItems: 'center', marginTop: 40,
  },
  submitText: { color: '#FFF', fontSize: 18, fontWeight: '700' },
});

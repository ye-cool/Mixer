import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import { addItem } from '../../services/homeBarApi';
import { searchRecipes } from '../../services/recipeApi';
import BarcodeScannerModal from '../../components/Scanner/BarcodeScannerModal';

export default function AddItemScreen() {
  const { accessToken } = useAuth();
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const handleSearchAdd = async () => {
    if (!query.trim() || !accessToken) return;
    setLoading(true);
    try {
      await addItem(accessToken, query.trim(), 'search');
      Alert.alert('添加成功', `「${query.trim()}」已加入酒柜`);
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('添加失败', err.message);
    }
    setLoading(false);
  };

  const handleBarcodeScanned = async (barcode: string, data?: { ingredientName: string; brandName: string } | null) => {
    setShowScanner(false);
    if (!accessToken) return;
    if (!data) {
      Alert.alert('未识别', '该条码不在数据库中，请输入配料名手动添加');
      return;
    }
    setLoading(true);
    try {
      await addItem(accessToken, data.ingredientName, 'scan');
      Alert.alert('添加成功', `「${data.brandName || data.ingredientName}」已加入酒柜`);
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('添加失败', err.message);
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>添加酒品</Text>
        <Text style={styles.subtitle}>搜索、扫码或拍照添加基酒和配料</Text>

        {/* 搜索添加 */}
        <View style={styles.section}>
          <Text style={styles.label}>搜索配料</Text>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.input}
              placeholder="输入配料名（如：金酒、君度...）"
              placeholderTextColor="#666"
              value={query}
              onChangeText={setQuery}
              returnKeyType="search"
              onSubmitEditing={handleSearchAdd}
            />
            <TouchableOpacity
              style={[styles.addBtn, loading && styles.btnDisabled]}
              onPress={handleSearchAdd}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#FFF" size="small" /> : <Text style={styles.addBtnText}>添加</Text>}
            </TouchableOpacity>
          </View>
        </View>

        {/* 扫码添加 */}
        <TouchableOpacity style={styles.optionCard} onPress={() => setShowScanner(true)}>
          <Text style={styles.optionIcon}>📷</Text>
          <View style={styles.optionInfo}>
            <Text style={styles.optionTitle}>扫描条形码</Text>
            <Text style={styles.optionDesc}>扫描酒瓶上的条形码自动识别酒款</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* 拍照添加 */}
        <TouchableOpacity style={styles.optionCard}>
          <Text style={styles.optionIcon}>📸</Text>
          <View style={styles.optionInfo}>
            <Text style={styles.optionTitle}>拍照识别</Text>
            <Text style={styles.optionDesc}>拍摄酒瓶正面照片进行图像识别</Text>
          </View>
          <Text style={styles.optionDescHint}>即将上线</Text>
        </TouchableOpacity>
      </View>

      {/* 条码扫描 Modal */}
      <BarcodeScannerModal
        visible={showScanner}
        onClose={() => setShowScanner(false)}
        onScanned={handleBarcodeScanned}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  content: { flex: 1, padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#8A8A9A', marginBottom: 32 },
  section: { marginBottom: 24 },
  label: { fontSize: 16, color: '#CCC', marginBottom: 8 },
  searchRow: { flexDirection: 'row', gap: 12 },
  input: {
    flex: 1, backgroundColor: '#1A1A2E', borderRadius: 12, padding: 14,
    fontSize: 16, color: '#FFF', borderWidth: 1, borderColor: '#2A2A3E',
  },
  addBtn: {
    backgroundColor: '#E94560', borderRadius: 12,
    paddingHorizontal: 24, justifyContent: 'center',
  },
  btnDisabled: { opacity: 0.6 },
  addBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  optionCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: '#2A2A3E',
  },
  optionIcon: { fontSize: 32, marginRight: 16 },
  optionInfo: { flex: 1 },
  optionTitle: { fontSize: 17, color: '#FFF', fontWeight: '600', marginBottom: 4 },
  optionDesc: { fontSize: 13, color: '#8A8A9A' },
  optionDescHint: { fontSize: 13, color: '#555' },
  arrow: { fontSize: 24, color: '#555' },
});

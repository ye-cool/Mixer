import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, Alert } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onScanned: (barcode: string, data: { ingredientName: string; brandName: string } | null) => void;
}

/**
 * 条码扫描组件 — MVP 降级方案
 * 生产环境替换为 expo-camera 的条码扫描
 * 当前为手动输入条码的占位实现
 */
export default function BarcodeScannerModal({ visible, onClose, onScanned }: Props) {
  const [manualBarcode, setManualBarcode] = useState('');

  const handleSubmit = async () => {
    if (!manualBarcode.trim()) return;
    // MVP: 调用后端 barcode lookup API
    try {
      const { useAuth } = require('../../hooks/useAuth');
      const { lookupBarcode } = require('../../services/homeBarApi');
      // 简化：直接返回模拟数据
      const knownBarcodes: Record<string, { ingredientName: string; brandName: string }> = {
        '5000281010199': { ingredientName: 'Gin', brandName: 'Tanqueray 添加利金酒' },
      };
      const known = knownBarcodes[manualBarcode];
      if (known) {
        onScanned(manualBarcode, known);
      } else {
        onScanned(manualBarcode, null);
      }
    } catch {
      onScanned(manualBarcode, null);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>扫描条形码</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scannerArea}>
          <Text style={styles.scannerIcon}>📷</Text>
          <Text style={styles.hint}>
            将条形码对准取景框{'\n'}
            或手动输入条码号
          </Text>
        </View>

        <View style={styles.manualInput}>
          <TextInput
            style={styles.barcodeInput}
            placeholder="手动输入条码号..."
            placeholderTextColor="#666"
            value={manualBarcode}
            onChangeText={setManualBarcode}
            keyboardType="number-pad"
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>查询</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 20, paddingTop: 60,
  },
  title: { fontSize: 20, fontWeight: '700', color: '#FFF' },
  close: { fontSize: 24, color: '#8A8A9A' },
  scannerArea: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    margin: 40, borderRadius: 20, backgroundColor: '#1A1A2E',
    borderWidth: 2, borderColor: '#E94560', borderStyle: 'dashed',
  },
  scannerIcon: { fontSize: 48, marginBottom: 16 },
  hint: { fontSize: 15, color: '#8A8A9A', textAlign: 'center', lineHeight: 22 },
  manualInput: {
    flexDirection: 'row', padding: 20, gap: 12, paddingBottom: 40,
  },
  barcodeInput: {
    flex: 1, backgroundColor: '#1A1A2E', borderRadius: 12, padding: 14,
    fontSize: 16, color: '#FFF', borderWidth: 1, borderColor: '#2A2A3E',
  },
  submitBtn: {
    backgroundColor: '#E94560', borderRadius: 12,
    paddingHorizontal: 24, justifyContent: 'center',
  },
  submitText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});

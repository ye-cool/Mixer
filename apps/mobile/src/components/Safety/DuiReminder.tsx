import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';

interface Props { visible: boolean; onDismiss: () => void }

export default function DuiReminder({ visible, onDismiss }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.emoji}>🚗</Text>
          <Text style={styles.title}>安全驾驶提醒</Text>
          <Text style={styles.text}>饮酒后请勿驾车，安全第一。{'\n'}请选择代驾或公共交通出行。</Text>
          <TouchableOpacity style={styles.btn} onPress={onDismiss}>
            <Text style={styles.btnText}>我知道了</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 40 },
  card: { backgroundColor: '#1A1A2E', borderRadius: 20, padding: 32, alignItems: 'center', width: '100%', borderWidth: 1, borderColor: '#2A2A3E' },
  emoji: { fontSize: 48, marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#FFF', marginBottom: 12 },
  text: { fontSize: 15, color: '#8A8A9A', textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  btn: { backgroundColor: '#E94560', borderRadius: 12, paddingHorizontal: 40, paddingVertical: 14 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});

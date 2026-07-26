import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface Props {
  stepNumber: number;
  totalSteps: number;
  instruction: string;
  imageUrl: string | null;
  durationSeconds: number | null;
  equipmentNeeded: string[];
  equipmentSubstitute: string | null;
  failurePoints: string | null;
  unitSystem: 'metric' | 'imperial';
}

export default function StepCard({
  stepNumber, totalSteps, instruction,
  equipmentNeeded, equipmentSubstitute, failurePoints,
}: Props) {
  return (
    <View style={styles.card}>
      {/* 进度指示 */}
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{stepNumber}/{totalSteps}</Text>
        </View>
      </View>

      {/* 图片占位 */}
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageEmoji}>🍸</Text>
      </View>

      {/* 说明文字 */}
      <Text style={styles.instruction}>{instruction}</Text>

      {/* 器具提示 */}
      {equipmentNeeded?.length > 0 && (
        <View style={styles.tipRow}>
          <Text style={styles.tipIcon}>🔧</Text>
          <Text style={styles.tipText}>需要：{equipmentNeeded.join(', ')}</Text>
        </View>
      )}

      {/* 器具替代 */}
      {equipmentSubstitute && (
        <View style={styles.tipRow}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={styles.subText}>{equipmentSubstitute}</Text>
        </View>
      )}

      {/* 失败提醒 */}
      {failurePoints && (
        <View style={styles.warningRow}>
          <Text style={styles.tipIcon}>⚠️</Text>
          <Text style={styles.warningText}>{failurePoints}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#E94560',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  imagePlaceholder: {
    height: 180,
    backgroundColor: '#0F0F23',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  imageEmoji: {
    fontSize: 48,
  },
  instruction: {
    fontSize: 17,
    color: '#DDD',
    lineHeight: 26,
    marginBottom: 12,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
    gap: 8,
  },
  tipIcon: {
    fontSize: 16,
  },
  tipText: {
    fontSize: 14,
    color: '#8A8A9A',
    flex: 1,
  },
  subText: {
    fontSize: 14,
    color: '#4ADE80',
    flex: 1,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#2A1A1E',
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    gap: 8,
  },
  warningText: {
    fontSize: 13,
    color: '#FBBF24',
    flex: 1,
    lineHeight: 18,
  },
});

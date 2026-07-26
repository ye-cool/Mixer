import React, { useState, useEffect, useReducer } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import StepCard from '../../components/Making/StepCard';
import UnitConverter from '../../components/Making/UnitConverter';
import TimerButton from '../../components/Making/TimerButton';
import SubstitutionTip from '../../components/Making/SubstitutionTip';
import FailureWarning from '../../components/Making/FailureWarning';
import AbvDisplay from '../../components/Making/AbvDisplay';
import { fetchRecipeDetail, RecipeFullDetail } from '../../services/recipeApi';

interface MakingState {
  currentStep: number;
  unitSystem: 'metric' | 'imperial';
}

type Action =
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'TOGGLE_UNIT' };

function reducer(state: MakingState, action: Action): MakingState {
  switch (action.type) {
    case 'NEXT_STEP':
      return { ...state, currentStep: state.currentStep + 1 };
    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(1, state.currentStep - 1) };
    case 'TOGGLE_UNIT':
      return { ...state, unitSystem: state.unitSystem === 'metric' ? 'imperial' : 'metric' };
    default:
      return state;
  }
}

export default function MakingScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const recipeId = route.params?.id;
  const recipeName = route.params?.name || '制作中';

  const [detail, setDetail] = useState<RecipeFullDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useReducer(reducer, { currentStep: 1, unitSystem: 'metric' });

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchRecipeDetail(recipeId);
        setDetail(data);
      } catch { Alert.alert('加载失败'); }
      setLoading(false);
    })();
  }, [recipeId]);

  if (loading) {
    return <SafeAreaView style={styles.container}><ActivityIndicator style={{ marginTop: 100 }} color="#E94560" size="large" /></SafeAreaView>;
  }
  if (!detail) {
    return <SafeAreaView style={styles.container}><Text style={styles.error}>加载失败</Text></SafeAreaView>;
  }

  const { recipe, ingredients, steps } = detail;
  const currentStep = steps.find((s) => s.stepNumber === state.currentStep);
  const totalSteps = steps.length;
  const isFirst = state.currentStep === 1;
  const isLast = state.currentStep === totalSteps;

  // ABV 计算
  const alcIngredients = ingredients.filter((i) => i.abvPercent != null && i.abvPercent > 0).map((i) => ({
    volumeMl: i.amountMl,
    abvPercent: i.abvPercent!,
  }));
  const totalVolume = ingredients.reduce((sum, i) => sum + i.amountMl, 0);

  // 简化的 ABV 计算
  const totalAlc = alcIngredients.reduce((sum, i) => sum + (i.volumeMl * i.abvPercent) / 100, 0);
  const abv = totalVolume > 0 ? Math.round((totalAlc / totalVolume) * 100 * 10) / 10 : 0;
  const standardDrinks = Math.round(((totalVolume * abv) / 100 / 12.7) * 10) / 10;

  const handleComplete = () => {
    Alert.alert('制作完成 🎉', `你完成了「${recipeName}」的制作！记录这次体验？`, [
      { text: '稍后', style: 'cancel' },
      { text: '记录', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 进度条 */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${(state.currentStep / totalSteps) * 100}%` }]} />
      </View>

      {/* ABV 展示 */}
      <AbvDisplay abv={abv} standardDrinks={standardDrinks} />

      {/* 单位切换 */}
      <UnitConverter unitSystem={state.unitSystem} onToggle={() => dispatch({ type: 'TOGGLE_UNIT' })} />

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* 当前步骤卡片 */}
        {currentStep && (
          <>
            <StepCard
              stepNumber={currentStep.stepNumber}
              totalSteps={totalSteps}
              instruction={currentStep.instruction}
              imageUrl={currentStep.imageUrl}
              durationSeconds={currentStep.durationSeconds}
              equipmentNeeded={currentStep.equipmentNeeded || []}
              equipmentSubstitute={currentStep.equipmentSubstitute}
              failurePoints={currentStep.failurePoints}
              unitSystem={state.unitSystem}
            />

            {/* 计时器 */}
            {currentStep.durationSeconds != null && (
              <TimerButton
                seconds={currentStep.durationSeconds}
                onComplete={() => {}}
              />
            )}

            {/* 器具替代 */}
            {currentStep.equipmentNeeded?.length > 0 && (
              <SubstitutionTip
                equipmentNeeded={currentStep.equipmentNeeded}
                substitute={currentStep.equipmentSubstitute}
              />
            )}

            {/* 失败提醒 */}
            <FailureWarning failurePoints={currentStep.failurePoints} />

            {/* 配料用量快览 */}
            <View style={styles.ingredientQuick}>
              <Text style={styles.quickTitle}>当前配料用量</Text>
              {ingredients
                .filter((i) => !i.isOptional)
                .map((ing) => (
                  <View key={ing.id} style={styles.quickRow}>
                    <Text style={styles.quickName}>{ing.name}</Text>
                    <Text style={styles.quickAmount}>
                      {state.unitSystem === 'metric'
                        ? `${ing.amountMl} ml`
                        : `${Math.round(ing.amountMl / 29.5735 * 10) / 10} oz`}
                    </Text>
                  </View>
                ))}
            </View>
          </>
        )}
      </ScrollView>

      {/* 底部控制 */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.ctrlBtn, isFirst && styles.ctrlDisabled]}
          onPress={() => dispatch({ type: 'PREV_STEP' })}
          disabled={isFirst}
        >
          <Text style={[styles.ctrlText, isFirst && styles.ctrlDisabledText]}>上一步</Text>
        </TouchableOpacity>

        {isLast ? (
          <TouchableOpacity style={styles.completeBtn} onPress={handleComplete}>
            <Text style={styles.completeText}>🎉 完成</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.nextBtn} onPress={() => dispatch({ type: 'NEXT_STEP' })}>
            <Text style={styles.nextText}>下一步 →</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F23' },
  error: { textAlign: 'center', marginTop: 100, color: '#8A8A9A' },
  progressBar: {
    height: 4, backgroundColor: '#1A1A2E',
  },
  progressFill: {
    height: '100%', backgroundColor: '#E94560',
  },
  scroll: { flex: 1 },
  ingredientQuick: {
    backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16,
    marginHorizontal: 16, marginTop: 12,
    borderWidth: 1, borderColor: '#2A2A3E',
  },
  quickTitle: { fontSize: 14, color: '#E94560', fontWeight: '600', marginBottom: 10 },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  quickName: { fontSize: 14, color: '#CCC' },
  quickAmount: { fontSize: 14, color: '#8A8A9A', fontWeight: '500' },
  controls: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', padding: 16, gap: 12,
    backgroundColor: '#0F0F23', borderTopWidth: 1, borderTopColor: '#1A1A2E',
    paddingBottom: 32,
  },
  ctrlBtn: {
    flex: 1, padding: 16, borderRadius: 12,
    backgroundColor: '#1A1A2E', alignItems: 'center', borderWidth: 1, borderColor: '#2A2A3E',
  },
  ctrlDisabled: { opacity: 0.3 },
  ctrlText: { fontSize: 16, color: '#8A8A9A', fontWeight: '600' },
  ctrlDisabledText: { color: '#333' },
  nextBtn: {
    flex: 2, padding: 16, borderRadius: 12,
    backgroundColor: '#E94560', alignItems: 'center',
  },
  nextText: { fontSize: 16, color: '#FFF', fontWeight: '700' },
  completeBtn: {
    flex: 2, padding: 16, borderRadius: 12,
    backgroundColor: '#4ADE80', alignItems: 'center',
  },
  completeText: { fontSize: 16, color: '#000', fontWeight: '700' },
});

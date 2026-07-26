// ABV（Alcohol By Volume）及标准杯计算
// 中国标准杯：10g 纯酒精 = 约 12.7ml 纯酒精

const STANDARD_DRINK_ML_ALCOHOL = 12.7; // 中国标准杯含 10g 纯酒精 ≈ 12.7ml

interface IngredientInput {
  volumeMl: number;
  abvPercent: number; // 0-100 的酒精度
}

/**
 * 计算混合饮品的最终 ABV
 * @param ingredients 各含酒精配料及其体积和酒精度
 * @param totalVolumeMl 饮品总体积（含非酒精配料）
 * @returns ABV 百分比 (0-100)
 */
export function calculateAbv(
  ingredients: IngredientInput[],
  totalVolumeMl: number,
): number {
  if (totalVolumeMl <= 0) return 0;

  const totalAlcoholMl = ingredients.reduce((sum, ing) => {
    return sum + (ing.volumeMl * ing.abvPercent) / 100;
  }, 0);

  return Math.round((totalAlcoholMl / totalVolumeMl) * 100 * 10) / 10;
}

/**
 * 计算标准杯数量
 * @param volumeMl 饮品总体积
 * @param abvPercent ABV 百分比
 * @returns 标准杯数
 */
export function calculateStandardDrinks(
  volumeMl: number,
  abvPercent: number,
): number {
  const alcoholMl = (volumeMl * abvPercent) / 100;
  return Math.round((alcoholMl / STANDARD_DRINK_ML_ALCOHOL) * 10) / 10;
}

/**
 * 判断饮品是否含酒精
 */
export function isAlcoholic(abvPercent: number): boolean {
  return abvPercent > 0.5;
}

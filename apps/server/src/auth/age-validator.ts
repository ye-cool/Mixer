// 年龄验证工具 — 中国法规定义 18 岁为成年饮酒年龄
const MINIMUM_AGE = 18;

/**
 * 验证用户年龄是否满足最低饮酒年龄
 * @param birthDate ISO 8601 日期字符串 (YYYY-MM-DD)
 * @throws ForbiddenException 若用户未满 18 岁
 */
export function validateAge(birthDate: string): void {
  const birth = new Date(birthDate);
  if (isNaN(birth.getTime())) {
    throw new Error('Invalid birth date format');
  }

  const today = new Date();
  // 使用 365.25 天/年平均修正闰年影响
  const ageInDays = (today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24);
  const age = ageInDays / 365.25;

  if (age < MINIMUM_AGE) {
    throw new Error('AGE_RESTRICTED: 本应用仅限 18 岁以上用户使用');
  }
}

export { MINIMUM_AGE };

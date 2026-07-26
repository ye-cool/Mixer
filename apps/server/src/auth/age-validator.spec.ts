const { validateAge, MINIMUM_AGE } = require('../age-validator');

describe('age-validator', () => {
  describe('validateAge', () => {
    it('成年用户 (18 岁生日当天) 通过', () => {
      const today = new Date();
      const birthDate = new Date(
        today.getFullYear() - MINIMUM_AGE,
        today.getMonth(),
        today.getDate(),
      );
      const dateStr = birthDate.toISOString().split('T')[0];
      expect(() => validateAge(dateStr)).not.toThrow();
    });

    it('未成年用户 (17 岁) 抛出 AGE_RESTRICTED 错误', () => {
      const today = new Date();
      const birthDate = new Date(
        today.getFullYear() - 17,
        today.getMonth(),
        today.getDate() + 1,
      );
      const dateStr = birthDate.toISOString().split('T')[0];
      expect(() => validateAge(dateStr)).toThrow(/AGE_RESTRICTED/);
    });

    it('13 岁用户抛出 AGE_RESTRICTED 错误', () => {
      const today = new Date();
      const birthDate = new Date(
        today.getFullYear() - 13,
        today.getMonth(),
        today.getDate(),
      );
      const dateStr = birthDate.toISOString().split('T')[0];
      expect(() => validateAge(dateStr)).toThrow(/AGE_RESTRICTED/);
    });

    it('25 岁成年用户通过', () => {
      const today = new Date();
      const birthDate = new Date(
        today.getFullYear() - 25,
        today.getMonth(),
        today.getDate(),
      );
      const dateStr = birthDate.toISOString().split('T')[0];
      expect(() => validateAge(dateStr)).not.toThrow();
    });

    it('==边界：恰好 18 岁生日前一天还未成年==', () => {
      const today = new Date();
      const birthDate = new Date(
        today.getFullYear() - MINIMUM_AGE,
        today.getMonth(),
        today.getDate() + 1, // 明天才满 18 岁
      );
      const dateStr = birthDate.toISOString().split('T')[0];
      expect(() => validateAge(dateStr)).toThrow(/AGE_RESTRICTED/);
    });

    it('无效日期格式抛出错误', () => {
      expect(() => validateAge('not-a-date')).toThrow('Invalid birth date format');
    });
  });
});

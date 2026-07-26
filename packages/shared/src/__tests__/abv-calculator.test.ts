const { calculateAbv, calculateStandardDrinks, isAlcoholic } = require('../validators/abv-calculator');

describe('abv-calculator', () => {
  describe('calculateAbv', () => {
    it('(30ml 40% gin + 20ml 15% vermouth) / 200ml total = 7.5%', () => {
      const result = calculateAbv(
        [
          { volumeMl: 30, abvPercent: 40 },
          { volumeMl: 20, abvPercent: 15 },
        ],
        200,
      );
      expect(result).toBe(7.5);
    });

    it('only non-alcoholic ingredients → 0%', () => {
      const result = calculateAbv([], 200);
      expect(result).toBe(0);
    });

    it('pure alcohol (100ml 100% → 500ml total = 20%)', () => {
      const result = calculateAbv(
        [{ volumeMl: 100, abvPercent: 100 }],
        500,
      );
      expect(result).toBe(20);
    });

    it('zero total volume → 0%', () => {
      const result = calculateAbv(
        [{ volumeMl: 30, abvPercent: 40 }],
        0,
      );
      expect(result).toBe(0);
    });

    it('multi-spirit cocktail', () => {
      // 45ml 40% rum + 15ml 40% rum + 30ml 24% cointreau = total 100ml
      const result = calculateAbv(
        [
          { volumeMl: 45, abvPercent: 40 },
          { volumeMl: 15, abvPercent: 40 },
          { volumeMl: 30, abvPercent: 24 },
        ],
        100,
      );
      // (45*0.4 + 15*0.4 + 30*0.24) / 100 * 100 = 18 + 6 + 7.2 = 31.2
      expect(result).toBe(31.2);
    });
  });

  describe('calculateStandardDrinks', () => {
    it('200ml 7.5% ABV → 1.2 standard drinks', () => {
      const result = calculateStandardDrinks(200, 7.5);
      expect(result).toBe(1.2);
    });

    it('500ml 5% beer → ~2.0 standard drinks', () => {
      const result = calculateStandardDrinks(500, 5);
      expect(result).toBe(2.0);
    });

    it('0% ABV → 0 standard drinks', () => {
      const result = calculateStandardDrinks(200, 0);
      expect(result).toBe(0);
    });

    it('single neat spirit: 45ml 40% → ~1.4 standard drinks', () => {
      const result = calculateStandardDrinks(45, 40);
      expect(result).toBe(1.4);
    });
  });

  describe('isAlcoholic', () => {
    it('0% ABV → false', () => {
      expect(isAlcoholic(0)).toBe(false);
    });

    it('0.5% ABV → false (threshold)', () => {
      expect(isAlcoholic(0.5)).toBe(false);
    });

    it('5% ABV → true', () => {
      expect(isAlcoholic(5)).toBe(true);
    });

    it('40% ABV → true', () => {
      expect(isAlcoholic(40)).toBe(true);
    });
  });
});

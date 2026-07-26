const { convertVolume } = require('../validators/unit-converter');

describe('unit-converter', () => {
  describe('convertVolume', () => {
    it('30ml → 1.0oz', () => {
      expect(convertVolume(30, 'ml', 'oz')).toBe(1.0);
    });

    it('1oz → 30ml', () => {
      expect(convertVolume(1, 'oz', 'ml')).toBe(30);
    });

    it('1 tsp → 5ml', () => {
      expect(convertVolume(1, 'tsp', 'ml')).toBe(5);
    });

    it('1 dash → 1ml (rounded from 0.9)', () => {
      expect(convertVolume(1, 'dash', 'ml')).toBe(1);
    });

    it('1 tbsp → 15ml', () => {
      expect(convertVolume(1, 'tbsp', 'ml')).toBe(15);
    });

    it('1 cup → 237ml', () => {
      expect(convertVolume(1, 'cup', 'ml')).toBe(237);
    });

    it('1 cl → 10ml', () => {
      expect(convertVolume(1, 'cl', 'ml')).toBe(10);
    });

    it('identity conversion (ml → ml)', () => {
      expect(convertVolume(100, 'ml', 'ml')).toBe(100);
    });

    it('zero value returns zero', () => {
      expect(convertVolume(0, 'ml', 'oz')).toBe(0);
    });

    it('large value (> 1000ml)', () => {
      expect(convertVolume(1000, 'ml', 'oz')).toBeGreaterThan(30);
    });

    it('throws on unknown from-unit', () => {
      expect(() => convertVolume(1, 'gallon', 'ml')).toThrow('Unknown unit: gallon');
    });

    it('throws on unknown to-unit', () => {
      expect(() => convertVolume(1, 'ml', 'gallon')).toThrow('Unknown unit: gallon');
    });
  });
});
